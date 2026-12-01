"""Render all 400 authored Spanish two-voice dialogues with Google Chirp 3 HD.

Each MP3 is tied to a content/voice/effect hash. Never rewrites the game or
silently substitutes browser speech. TTS_KEY is the existing Actions secret.
"""
import argparse
import base64
from concurrent.futures import ThreadPoolExecutor, as_completed
import hashlib
import json
import os
from pathlib import Path
import shutil
import subprocess
import tempfile
import threading
import time
import urllib.error
import urllib.request

from build_secret_bank_es import ROOT, PAGE_DIR, build, make_bank

OUTPUT = PAGE_DIR / 'audio/transmision-secreta'
CACHE = ROOT / '.cache/secret-chirp-es-v1'
API = 'https://texttospeech.googleapis.com/v1/'
_lock = threading.Lock()
_last_request = 0.0


def api_request(path, body=None):
    global _last_request
    key = os.environ.get('TTS_KEY')
    if not key:
        raise RuntimeError('TTS_KEY is missing; no substitute voice will be generated')
    for attempt in range(6):
        with _lock:
            remaining = 1.15 - (time.monotonic() - _last_request)
            if remaining > 0:
                time.sleep(remaining)
            _last_request = time.monotonic()
        request = urllib.request.Request(
            API + path, data=json.dumps(body).encode() if body is not None else None,
            headers={'Content-Type': 'application/json', 'X-Goog-Api-Key': key})
        try:
            with urllib.request.urlopen(request, timeout=90) as response:
                return json.load(response)
        except urllib.error.HTTPError as error:
            if error.code not in [429, 500, 502, 503, 504] or attempt == 5:
                # Do not print request headers or credential-bearing URLs.
                raise RuntimeError(f'Google TTS failed with HTTP {error.code}') from None
        except (TimeoutError, urllib.error.URLError):
            if attempt == 5:
                raise RuntimeError('Google TTS request failed after retries') from None
        time.sleep(min(30, 2 ** (attempt + 1)))
    raise RuntimeError('Google TTS request failed')


def check_voices(bank):
    result = api_request('voices?languageCode=es-ES')
    available = {v['name']: v for v in result['voices']}
    for voice in {turn['voice'] for c in bank['cases'] for turn in c['dialogue']}:
        if voice not in available or 'es-ES' not in available[voice]['languageCodes']:
            raise RuntimeError(f'Required Spanish voice unavailable: {voice}')
    genders = {available[t['voice']]['ssmlGender'] for c in bank['cases'] for t in c['dialogue']}
    if not {'MALE', 'FEMALE'}.issubset(genders):
        raise RuntimeError('Both male and female Spanish voices are required')


def validate_audio(path):
    if not path.is_file() or path.stat().st_size < 1000:
        return False
    try:
        subprocess.run(['ffmpeg', '-v', 'error', '-xerror', '-i', str(path), '-f', 'null', '-'],
                       check=True, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)
        duration = float(subprocess.check_output(
            ['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
             '-of', 'default=noprint_wrappers=1:nokey=1', str(path)]))
        return 1 < duration < 120
    except (ValueError, subprocess.SubprocessError):
        return False


def synthesise(turn, rate):
    signature = json.dumps([turn['text'], turn['voice'], rate, 24000], sort_keys=True)
    target = CACHE / (hashlib.sha256(signature.encode()).hexdigest() + '.wav')
    if target.exists() and target.stat().st_size > 1000:
        return target
    result = api_request('text:synthesize', {
        'input': {'text': turn['text']},
        'voice': {'languageCode': 'es-ES', 'name': turn['voice']},
        'audioConfig': {'audioEncoding': 'LINEAR16', 'sampleRateHertz': 24000,
                        'speakingRate': rate}})
    wav = base64.b64decode(result['audioContent'], validate=True)
    if wav[:4] != b'RIFF' or len(wav) < 1000:
        raise RuntimeError('Google returned invalid WAV audio')
    temp = target.with_suffix('.tmp')
    temp.write_bytes(wav)
    temp.replace(target)
    return target


def render(case):
    destination = OUTPUT / case['audioFile']
    if validate_audio(destination):
        return case['id']
    turns = [synthesise(turn, case['rate']) for turn in case['dialogue']]
    destination.parent.mkdir(parents=True, exist_ok=True)
    # Mild radio EQ; squelch only outside speech. No music or noise over words.
    filters = (
        '[0:a]highpass=f=190,lowpass=f=4800,acompressor=threshold=0.1:ratio=2:'
        'attack=8:release=100,loudnorm=I=-18:TP=-2:LRA=7,aresample=24000,'
        'aformat=sample_fmts=fltp:channel_layouts=mono[a];'
        '[1:a]highpass=f=190,lowpass=f=4800,acompressor=threshold=0.1:ratio=2:'
        'attack=8:release=100,loudnorm=I=-18:TP=-2:LRA=7,aresample=24000,'
        'aformat=sample_fmts=fltp:channel_layouts=mono[b];'
        '[2:a]bandpass=f=1900:w=2200,afade=t=out:st=0.025:d=0.075[open];'
        '[3:a]bandpass=f=1700:w=2000,afade=t=out:st=0.020:d=0.060[close];'
        '[4:a]anull[pause];[open][a][pause][b][close]concat=n=5:v=0:a=1[out]')
    temp = destination.with_suffix('.tmp.mp3')
    subprocess.run([
        'ffmpeg', '-y', '-v', 'error', '-i', str(turns[0]), '-i', str(turns[1]),
        '-f', 'lavfi', '-i', 'anoisesrc=a=0.045:r=24000:d=0.10:s=72',
        '-f', 'lavfi', '-i', 'anoisesrc=a=0.035:r=24000:d=0.08:s=73',
        '-f', 'lavfi', '-i', 'anullsrc=r=24000:cl=mono:d=0.24',
        '-filter_complex', filters, '-map', '[out]', '-ar', '24000', '-ac', '1',
        '-c:a', 'libmp3lame', '-b:a', '96k', str(temp)], check=True)
    if not validate_audio(temp):
        raise RuntimeError(f'Invalid rendered MP3: {case["id"]}')
    temp.replace(destination)
    return case['id']


def verify(bank):
    entries = []
    for case in bank['cases']:
        path = OUTPUT / case['audioFile']
        if not validate_audio(path):
            raise RuntimeError(f'Missing or invalid audio: {case["audioFile"]}')
        entries.append({'id': case['id'], 'file': case['audioFile'],
                        'sha256': hashlib.sha256(path.read_bytes()).hexdigest(),
                        'bytes': path.stat().st_size})
    return {'version': bank['version'], 'renderVersion': bank['renderVersion'],
            'count': len(entries), 'files': entries}


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--validate-content', action='store_true')
    parser.add_argument('--verify-only', action='store_true')
    args = parser.parse_args()
    build()
    bank = make_bank()
    if args.validate_content:
        return
    if not args.verify_only:
        check_voices(bank)
        CACHE.mkdir(parents=True, exist_ok=True)
        with ThreadPoolExecutor(max_workers=4) as executor:
            futures = [executor.submit(render, case) for case in bank['cases']]
            for count, future in enumerate(as_completed(futures), 1):
                print(f'[{count}/400] {future.result()}', flush=True)
    manifest = verify(bank)
    (OUTPUT / 'manifest-es-v1.json').write_text(json.dumps(manifest, indent=2) + '\n')
    print('Verified 400 matching Spanish two-voice MP3s; ready for atomic publication.', flush=True)


if __name__ == '__main__':
    main()

