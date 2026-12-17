"""Genera gli audio mancanti (una frase = un mp3) per tutte le materie in episodi/<materia>/.
Uso: python tools/tts.py [materia ...]   (senza argomenti: tutte le materie)
Richiede la variabile d'ambiente TTS_KEY (chiave API Google Cloud Text-to-Speech)."""
import base64, glob, html, json, os, subprocess, sys, tempfile, time, urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed
from pause import materia_pause

KEY = os.environ["TTS_KEY"]
VOICE = os.environ.get("TTS_VOICE", "it-IT-Chirp3-HD-Algieba")
VOICE_EN = os.environ.get("TTS_VOICE_EN", "en-GB-Chirp3-HD-Charon")
VOICE_ES = os.environ.get("TTS_VOICE_ES", "es-ES-Chirp3-HD-Charon")
RATE = float(os.environ.get("TTS_RATE", "0.94"))
SLOW = float(os.environ.get("TTS_RATE_SHORT", "0.82"))
WORKERS = int(os.environ.get("TTS_WORKERS", "10"))

def tts(text, lang="it", rate=None):
    voice = {"en": VOICE_EN, "es": VOICE_ES}.get(lang, VOICE)
    if "__X__" in text:
        marked = html.escape(text).replace(
            "__X__", '<phoneme alphabet="ipa" ph="iks">x</phoneme>')
        synthesis_input = {"ssml": f"<speak>{marked}</speak>"}
    else:
        synthesis_input = {"text": text}
    body = json.dumps({"input": synthesis_input,
                       "voice": {"languageCode": voice[:5], "name": voice},
                       "audioConfig": {"audioEncoding": "LINEAR16", "speakingRate": rate or RATE,
                                       "sampleRateHertz": 24000}}).encode()
    for attempt in range(6):
        try:
            req = urllib.request.Request(
                "https://texttospeech.googleapis.com/v1/text:synthesize?key=" + KEY,
                data=body, headers={"Content-Type": "application/json"})
            with urllib.request.urlopen(req, timeout=300) as r:
                return base64.b64decode(json.load(r)["audioContent"])
        except Exception as e:
            print(f"  riprovo ({attempt + 1}): {e}", flush=True)
            time.sleep(5 * (attempt + 1))
    raise RuntimeError("TTS fallita: " + text[:60])

GAP = {",": 0.20, ";": 0.24, ":": 0.24, ".": 0.32, "?": 0.32, "!": 0.32, "»": 0.12, ")": 0.12}

def pcm(wav_bytes):
    """Estrae i campioni 16 bit da un WAV LINEAR16 restituito da Google."""
    import io, wave, array
    with wave.open(io.BytesIO(wav_bytes)) as w:
        a = array.array("h", w.readframes(w.getnframes()))
    return a

def trim(a, thr=120, margin=1440):
    """Toglie il silenzio iniziale e finale (lascia 60 ms, per non tagliare consonanti deboli come la s) per evitare stacchi tra le voci."""
    i = next((k for k, v in enumerate(a) if abs(v) > thr), 0)
    j = next((k for k in range(len(a) - 1, -1, -1) if abs(a[k]) > thr), len(a) - 1)
    return a[max(0, i - margin): min(len(a), j + margin)]

def rms(a):
    return (sum(v * v for v in a[::4]) / max(1, len(a[::4]))) ** 0.5

def make(job):
    import array, wave
    text, out, sentence_rate = (*job, None)[:3]
    # text: stringa (una sola voce) oppure lista di parti [{"lang": "it"|"en"|"es", "text": ...}]
    parts = [p for p in (text if isinstance(text, list) else [{"lang": "it", "text": text}]) if p["text"].strip()]
    os.makedirs(os.path.dirname(out), exist_ok=True)
    part = out + ".part.mp3"
    if len(parts) == 1:
        with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as f:
            f.write(tts(parts[0]["text"].strip(), parts[0].get("lang", "it"), sentence_rate))
            src = f.name
    else:
        # piu' voci: taglia i silenzi, allinea il volume alla parte italiana, pause brevi e naturali
        def short(p):
            return p.get("lang", "it") != "it" and len(p["text"].split()) <= 3
        # le parole straniere brevi (es. "ser") vengono lette un po' piu' lente e con un respiro attorno
        clips = [(p, trim(pcm(tts(p["text"].strip(), p.get("lang", "it"), SLOW if short(p) else None)))) for p in parts]
        ref = [rms(c) for p, c in clips if p.get("lang", "it") == "it"] or [rms(c) for p, c in clips]
        target = sorted(ref)[len(ref) // 2]
        res = array.array("h", [0] * 1200)
        for k, (p, c) in enumerate(clips):
            g = target / max(1.0, rms(c))
            g = min(2.0, max(0.5, g))
            res.extend(int(max(-32767, min(32767, v * g))) for v in c)
            if k < len(clips) - 1:
                gap = p.get("pausa") or GAP.get(p["text"].strip()[-1:], 0.07)
                if short(p) or short(clips[k + 1][0]):
                    gap = max(gap, 0.14)
                res.extend([0] * int(24000 * gap))
        res.extend([0] * 2400)
        with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as f:
            src = f.name
        with wave.open(src, "wb") as w:
            w.setnchannels(1); w.setsampwidth(2); w.setframerate(24000); w.writeframes(res.tobytes())
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", src, "-ac", "1", "-ar", "24000",
                    "-c:a", "libmp3lame", "-b:a", "96k", part], check=True)
    os.replace(part, out)
    os.remove(src)
    return out

def jobs_for(materia):
    jobs, expected = [], []
    for f in sorted(glob.glob(f"episodi/{materia}/episodio-*.json")):
        d = json.load(open(f, encoding="utf-8"))
        for i, s in enumerate(d["sentences"], 1):
            out = f"audio/{materia}/episodio-{d['episode']}/frase-{i:02d}.mp3"
            expected.append((out, len(s.get("speech") or s["text"])))
            if not (os.path.exists(out) and os.path.getsize(out) > 1000):
                jobs.append((s.get("parts") or s.get("speech") or s["text"], out, s.get("rate")))
    return jobs, expected

def check(expected):
    bad = []
    for out, n in expected:
        r = subprocess.run(["ffmpeg", "-v", "error", "-i", out, "-f", "null", "-"],
                           capture_output=True, text=True)
        dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                                    "-of", "csv=p=0", out], capture_output=True, text=True).stdout or 0)
        if r.stderr.strip() or dur < n / 25 or dur > n / 6 + 3:
            bad.append((out, n, round(dur, 1)))
    return bad

materie = sys.argv[1:] or sorted(os.path.basename(p.rstrip("/")) for p in glob.glob("episodi/*/"))
ok = True
for m in materie:
    # una materia gia' registrata tiene la sua voce (scritta nel manifest)
    if "TTS_VOICE" not in os.environ and os.path.exists(f"audio/{m}/manifest.json"):
        VOICE = json.load(open(f"audio/{m}/manifest.json"))["voice"]
    jobs, expected = jobs_for(m)
    print(f"== {m}: {len(expected)} frasi, da generare {len(jobs)}", flush=True)
    done = 0
    with ThreadPoolExecutor(WORKERS) as ex:
        for fut in as_completed([ex.submit(make, j) for j in jobs]):
            fut.result()
            done += 1
            if done % 25 == 0:
                print(f"   {done}/{len(jobs)}", flush=True)
    if jobs:
        bad = check(expected)
        print(f"   controllo: {len(expected)} file, problemi {len(bad)}", flush=True)
        for b in bad:
            print("   PROBLEMA", b)
        ok = ok and not bad
        json.dump({"voice": VOICE, "speakingRate": RATE, "encoding": "mp3 96k mono 24kHz",
                   "episodes": len(glob.glob(f"episodi/{m}/episodio-*.json")), "files": len(expected)},
                  open(f"audio/{m}/manifest.json", "w"), indent=2)
        materia_pause(m)
sys.exit(0 if ok else 1)
