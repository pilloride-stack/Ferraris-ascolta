"""Campioni di voce per la mascotte (Chirp 3 HD). Non tocca il sito."""
import base64, json, os, urllib.request, urllib.error
OUT = "staging/prova-voce-avatar"
os.makedirs(OUT, exist_ok=True)
TESTI = {
 "benvenuto": "Ciao! Benvenuto al Ferraris. [pause short] Allora… cosa studiamo oggi? [pause short] Dai, non fare quella faccia: la storia è molto più divertente di quello che pensi!",
 "storia": "La Francia sembra finita. [pause] E qui succede l'incredibile! [pause short] Arriva una ragazza di diciassette anni, figlia di contadini… [pause short] Giovanna d'Arco!",
}
for v in ["Achird", "Puck", "Iapetus", "Sadaltager"]:
    for n, t in TESTI.items():
        body = {"input": {"markup": t}, "voice": {"languageCode": "it-IT", "name": "it-IT-Chirp3-HD-" + v},
                "audioConfig": {"audioEncoding": "MP3", "speakingRate": 1.0, "sampleRateHertz": 24000}}
        r = urllib.request.Request("https://texttospeech.googleapis.com/v1/text:synthesize?key=" + os.environ["TTS_KEY"],
                                   data=json.dumps(body).encode(), headers={"Content-Type": "application/json"})
        try:
            d = json.load(urllib.request.urlopen(r, timeout=120))
        except urllib.error.HTTPError as e:
            raise SystemExit(f"{v}/{n}: {e.code} " + json.loads(e.read()).get("error", {}).get("message", "")[:300])
        open(f"{OUT}/{v}-{n}.mp3", "wb").write(base64.b64decode(d["audioContent"]))
        print(v, n, "ok")
