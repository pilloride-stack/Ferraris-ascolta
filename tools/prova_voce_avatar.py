"""Frasi della mascotte per la home, voce Iapetus (Chirp 3 HD). Non tocca il sito."""
import base64, json, os, urllib.request, urllib.error
OUT = "staging/prova-voce-avatar/home"
os.makedirs(OUT, exist_ok=True)
FRASI = {
 "benvenuto": "Ciao! Benvenuto al Ferraris. [pause short] Sei già dei nostri… o stai solo dando un'occhiata?",
 "allievo": "Bentornato! [pause short] Dimmi la materia, e ti porto subito nel posto giusto.",
 "inizio": "Ottima domanda! [pause short] Parti dal programma, così sai cosa ti chiedono. Poi ascolta gli episodi, studia la dispensa… [pause short] e alla fine mettiti alla prova con i quiz.",
 "visita": "Bene, ti faccio vedere come funziona! [pause short] Per ogni materia trovi dispense, slide, mappe, quiz… e gli episodi: lezioni intere, da ascoltare quando vuoi.",
 "prova": "Vuoi provare? Fai pure! [pause short] Gli episodi e i quiz sono aperti a tutti. Le dispense, le slide e le mappe, invece, sono riservate ai nostri iscritti.",
 "iscrizione": "Mi fa piacere! [pause short] Prepariamo privatisti agli esami di idoneità dal millenovecentosettantadue. Siamo a Trieste, ma puoi seguirci da dove vuoi. [pause short] Qui trovi tutto per contattarci.",
}
for n, t in FRASI.items():
    body = {"input": {"markup": t}, "voice": {"languageCode": "it-IT", "name": "it-IT-Chirp3-HD-Iapetus"},
            "audioConfig": {"audioEncoding": "MP3", "speakingRate": 1.0, "sampleRateHertz": 24000}}
    r = urllib.request.Request("https://texttospeech.googleapis.com/v1/text:synthesize?key=" + os.environ["TTS_KEY"],
                               data=json.dumps(body).encode(), headers={"Content-Type": "application/json"})
    try:
        d = json.load(urllib.request.urlopen(r, timeout=120))
    except urllib.error.HTTPError as e:
        raise SystemExit(f"{n}: {e.code} " + json.loads(e.read()).get("error", {}).get("message", "")[:300])
    open(f"{OUT}/{n}.mp3", "wb").write(base64.b64decode(d["audioContent"]))
    print(n, "ok")
