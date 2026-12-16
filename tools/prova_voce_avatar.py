"""Domande dell'interrogazione, voce Iapetus (Chirp 3 HD). [en:...] e [es:...] usano la stessa voce in inglese e spagnolo. Non tocca il sito."""
import base64, io, json, os, re, shutil, subprocess, time, urllib.request, wave
from concurrent.futures import ThreadPoolExecutor
OUT = "staging/prova-voce-avatar/voce"
V = json.load(open("staging/prova-voce-avatar/voci.json", encoding="utf-8"))
LG = {"inglese-5": "en-GB", "spagnolo-5": "es-ES"}
def tts(t, lg, enc):
    body = {"input": {"markup": t} if "[pause" in t else {"text": t}, "voice": {"languageCode": lg, "name": lg + "-Chirp3-HD-Iapetus"},
            "audioConfig": {"audioEncoding": enc, "speakingRate": 1.0, "sampleRateHertz": 24000}}
    for k in range(7):
        try:
            r = urllib.request.Request("https://texttospeech.googleapis.com/v1/text:synthesize?key=" + os.environ["TTS_KEY"], data=json.dumps(body).encode(), headers={"Content-Type": "application/json"})
            return base64.b64decode(json.load(urllib.request.urlopen(r, timeout=120))["audioContent"])
        except Exception as e:
            if getattr(e, "code", 0) == 400:
                print(t[:60], e.read()[:200]); body["input"] = {"text": t.replace("; ", ". ") if k == 0 else t.replace("; ", ". ").replace(": ", ". ").replace(", e ", ". E ")}
            print(getattr(e, "code", e), flush=True); time.sleep(6 * (k + 1))
    raise SystemExit("fallita " + t)
def pcm(b):
    w = wave.open(io.BytesIO(b)); d = w.readframes(w.getnframes())
    import array
    a = array.array("h", d); n = 240; S = [max(map(abs, a[i:i+n]), default=0) for i in range(0, len(a), n)]
    v = [i for i, x in enumerate(S) if x > 260]
    if not v: return d
    return a[max(0, v[0]-4)*n:(v[-1]+8)*n].tobytes()
def fai(kv):
    n, t = kv; f = f"{OUT}/{n}.mp3"
    if os.path.exists(f): return
    os.makedirs(os.path.dirname(f), exist_ok=True); lg = LG.get(n.split("/")[0], "it-IT")
    if not re.search(r"\[(en|es):", t): open(f, "wb").write(tts(t, lg, "MP3")); return
    P = []
    for p in re.split(r"(\[(?:en|es):.*?\])", t):
        m = re.fullmatch(r"\[(en|es):(.*?)\]", p)
        if m: P.append(pcm(tts(m[2], {"en": "en-GB", "es": "es-ES"}[m[1]], "LINEAR16")))
        elif re.search(r"\w", p): P.append(pcm(tts(p.strip(), "it-IT", "LINEAR16")))
    s = (b"\0\0" * 6700).join(P)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "s16le", "-ar", "24000", "-ac", "1", "-i", "-", "-c:a", "libmp3lame", "-b:a", "32k", f], input=s, check=True)
U, C = {}, []
for k, t in V.items():
    c = (t, LG.get(k.split("/")[0], "it")) if not k.startswith("frasi/") else (k,)
    if c in U: C.append((k, U[c]))
    else: U[c] = k
with ThreadPoolExecutor(6) as x: list(x.map(fai, [(k, V[k]) for k in U.values()]))
for a, b in C:
    os.makedirs(os.path.dirname(f"{OUT}/{a}.mp3"), exist_ok=True); shutil.copyfile(f"{OUT}/{b}.mp3", f"{OUT}/{a}.mp3")
print(len(V), "ok,", len(C), "copiati")
# materie mancanti
# 1797456131
# 1797456459
# 1797457241
