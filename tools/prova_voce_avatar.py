"""Domande dell'interrogazione e frasi della mascotte, voce Iapetus (Chirp 3 HD). Non tocca il sito."""
import base64, json, os, time, urllib.request, urllib.error
from concurrent.futures import ThreadPoolExecutor
OUT = "staging/prova-voce-avatar/voce"
V = json.load(open("staging/prova-voce-avatar/voci.json", encoding="utf-8"))
V.update({
 "frasi/r-alto": "Bravo! [pause short] Mi sembra proprio una bella risposta. Confrontala con questa.",
 "frasi/r-medio": "Ci sei quasi! [pause short] Senti cosa potevi aggiungere.",
 "frasi/r-basso": "Non preoccuparti, si impara anche così. [pause short] Ascolta con calma la risposta.",
 "frasi/r-orale": "Ecco cosa dovevi dire. [pause short] Ascolta… e poi dimmi, sinceramente, com'è andata.",
 "frasi/codice": "Questa materia è riservata ai nostri iscritti. [pause short] Scrivi qui il tuo codice.",
 "frasi/codice-no": "Questo codice non mi risulta. [pause short] Controllalo, e riprova.",
 "frasi/scelta": "Bentornato! [pause short] Cosa facciamo oggi? Studiamo… [pause short] o ti interrogo?",
 "frasi/studia": "Dimmi la materia, e ti porto subito nel posto giusto.",
 "frasi/materia": "Mi piace, mettiamoci alla prova! [pause short] Che materia scegli?",
 "frasi/r-basso-1": "Questa è da ripassare. [pause short] Ecco che cosa dovevi dire.",
 "frasi/r-basso-2": "Ti manca ancora qualcosa. [pause short] Sentiamo insieme la risposta.",
 "frasi/r-basso-3": "Non ci siamo ancora, ma ci arriviamo. [pause short] Ascolta.",
 "frasi/r-basso-4": "Questa era difficile, vero? Ti aiuto io.",
 "frasi/r-basso-5": "Qui serve un ripasso. [pause short] Segui bene la risposta.",
 "frasi/r-medio-1": "Buona base! [pause short] Manca ancora qualche punto.",
 "frasi/r-medio-2": "Sei sulla strada giusta. [pause short] Completiamo la risposta.",
 "frasi/r-medio-3": "Una parte l'hai detta. [pause short] Vediamo il resto.",
 "frasi/r-medio-4": "Non male! [pause short] Ecco che cosa mancava.",
 "frasi/r-alto-1": "Ottimo! [pause short] I punti principali ci sono.",
 "frasi/r-alto-2": "Molto bene! [pause short] Si vede che hai studiato.",
 "frasi/r-alto-3": "Ben fatto! [pause short] Sentiamo la risposta completa.",
 "frasi/r-alto-4": "Così mi piace! [pause short] Continua in questo modo.",
 "frasi/r-orale-1": "Vediamo se hai detto tutto. [pause short] Ascolta.",
 "frasi/r-orale-2": "Bene. [pause short] Adesso confronta la tua risposta con la mia.",
 "frasi/r-orale-3": "Fatto? Allora sentiamo la risposta.",
 "frasi/come": "Bene! [pause short] Da dove partiamo, dalla materia o dall'anno?",
 "frasi/che-anno": "Che anno stai preparando?",
 "frasi/classe": "Mi piace, mettiamoci alla prova! [pause short] Che anno stai preparando?",
 "frasi/quale": "Perfetto. [pause short] E che materia scegli?",
 "frasi/anno": "Perfetto. [pause short] E che anno stai preparando?",
 "frasi/alto": "Bravo! [pause short] Mi sembra proprio una bella risposta. Confrontala con questa.",
 "frasi/medio": "Ci sei quasi! [pause short] Guarda cosa potevi aggiungere.",
 "frasi/basso": "Non preoccuparti, si impara anche così. [pause short] Leggi con calma la risposta.",
 "frasi/orale": "Ecco cosa dovevi dire. [pause short] Sii sincero… com'è andata?",
 "frasi/fine-alto": "Ottimo lavoro! [pause short] Sei sulla strada giusta.",
 "frasi/fine-medio": "Non male! [pause short] Ripassa gli argomenti qui sotto, e poi riproviamo.",
 "frasi/fine-basso": "Per oggi va bene così. [pause short] Riascolta questi episodi… e poi torna da me.",
})
def fai(kv):
    n, t = kv; f = f"{OUT}/{n}.mp3"
    if os.path.exists(f): return
    os.makedirs(os.path.dirname(f), exist_ok=True)
    body = {"input": {"markup": t} if "[pause" in t else {"text": t}, "voice": {"languageCode": "it-IT", "name": "it-IT-Chirp3-HD-Iapetus"},
            "audioConfig": {"audioEncoding": "MP3", "speakingRate": 1.0, "sampleRateHertz": 24000}}
    for k in range(6):
        try:
            r = urllib.request.Request("https://texttospeech.googleapis.com/v1/text:synthesize?key=" + os.environ["TTS_KEY"], data=json.dumps(body).encode(), headers={"Content-Type": "application/json"})
            d = base64.b64decode(json.load(urllib.request.urlopen(r, timeout=120))["audioContent"])
            open(f, "wb").write(d); return
        except Exception as e:
            if getattr(e, "code", 0) == 400:
                print(n, e.read()[:200]); t = t.replace("; ", ". "); body["input"] = {"text": t if k == 0 else t.replace(": ", ". ").replace(", e ", ". E ")}
            print(n, getattr(e, "code", e), flush=True); time.sleep(6 * (k + 1))
    raise SystemExit("fallita " + n)
with ThreadPoolExecutor(6) as x: list(x.map(fai, V.items()))
print(len(V), "ok")
# risposte complete
# matematica I-IV, fisica III-IV
