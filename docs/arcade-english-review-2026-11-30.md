# Revisione Ferraris Arcade English — 30 novembre 2026

## Vincoli rispettati

HTML visibile e CSS dei cinque giochi confrontati con `main`: identici.
Restano invariati selezione delle classi/categorie, punteggi, vite, combo,
durata delle operazioni e controlli. Sono corretti contenuti e comportamenti
difettosi; i tempi di lettura delle correzioni sono estesi.

## Secret Transmission

- 400 dialoghi scritti singolarmente: 200 per classe, 40 per ciascuna delle
  cinque categorie. Due battute tra agente e centrale per trasmissione.
- Dieci casi per ciascuno dei quattro livelli di difficoltà di ogni categoria.
  Si esaurisce il livello corrente prima di passare al successivo.
- Niente sostituzioni automatiche di nomi/oggetti per moltiplicare le frasi.
  I controlli rifiutano dialoghi identici e opzioni duplicate.
- Cronologia per classe e categoria condivisa tra operazioni tematiche e
  miste. Un caso viene registrato soltanto quando appare a schermo, non
  quando si prepara una partita. Persistenza locale; ripiego in memoria
  se il browser impedisce il salvataggio.
- Otto casi e tre vite come prima. Il ciclo ricomincia soltanto dopo
  l'esaurimento dei casi disponibili nella selezione.
- Correzione visibile per almeno 12 secondi; durata proporzionata al testo
  fino a 30 secondi. Riascoltare durante la correzione sospende l'avanzamento;
  alla fine dell'audio riparte l'intero tempo di lettura. Scheda nascosta e
  menu fermano avanzamento e audio.
- MP3 diversi per contenuto e configurazione, identificati da hash.
  Google Cloud `en-GB-Chirp3-HD-Charon` e `en-GB-Chirp3-HD-Aoede`:
  entrambe le voci in ogni dialogo; ruoli maschile/femminile alternati.
  Ritmo 0,88 in prima e 0,94 in seconda.
- Filtro radio moderato e brevi rumori di apertura/chiusura fuori dal
  parlato. Nessuna voce del browser, musica o rumore sovrapposto alle parole.
- La procedura verifica voci britanniche, decodificabilità e durata di
  tutti i 400 MP3 prima di registrarli in un commit. Manifest con hash dei
  file. Cache per riprendere le richieste già completate.

## Word Attack

Restano 223 quesiti e le categorie esistenti. Eliminati distrattori che erano
risposte grammaticalmente valide (per esempio `does play`), corretto il
soggetto di `raining` e chiarito quando è richiesta una forma specifica
(zero conditional, backshift, obbligo, abilità). Corretta una deduzione
negativa fondata solo su luci spente. Correzione mostrata anche a tempo
scaduto e leggibile almeno nove secondi. Pausa e ripresa conservano lo
stato della correzione e non permettono un secondo punteggio.

## Survive in London

Restano 200 situazioni, classi, itinerari, immagini e stile cinematografico.
I prompt specifici non vengono più sostituiti da domande generiche che
eliminavano il contesto. Concordanza `How much are these/those ...`;
risposte pertinenti per host family, resoconti della giornata, richieste
nel museo, regole, esperienze, lavoro di gruppo e riflessioni finali.
Il viaggio continua a prevedere otto tappe. Spiegazione anche dopo errore,
tempo di lettura adeguato e pausa che arresta l'avanzamento.

## Verb Invaders

Conservati paradigmi, settori, dodici ondate, tre corsie, intercettazione,
effetti e combo. Le risposte lunghe sul canvas si adattano alla corsia. Eliminati i
distrattori duplicati che potevano comparire con paradigmi invariabili.
Mostrata la soluzione anche se la formazione supera la linea di difesa;
5,5 secondi per leggerla. Eliminati intercetti involontari da tasto tenuto
premuto e blocco del movimento touch dovuto a mancato rilascio del puntatore.

## Word Jumper

Restano 200 voci, dieci portali, categorie e animazioni. Corrette:
`deadline` → scadenza; `call back` → richiamare; `break down` → guastarsi;
`run out of` → rimanere senza; `platform` → banchina della stazione.
Precisato il senso di `bring`. Distrattori sempre distinti anche quando
una traduzione compare in più voci; reliable e trustworthy non sono
alternative in conflitto per affidabile. L'animazione pendente viene annullata
uscendo al menu. Errori leggibili per 6,5 secondi; nessuna risposta
involontaria da tasto mantenuto premuto.

## Verifica

Eseguire dalla radice:

```sh
python3 tools/secret_transmission.py --validate-content
node tools/test_secret_transmission.cjs
node tools/test_secret_player.cjs
node tools/test_arcade_english.cjs
node tools/test_arcade_state.cjs
```

Controllati cicli completi senza ripetizioni, progressione, riapertura,
cronologia mista, indisponibilità di localStorage, partita completa,
replay, doppio clic, cambio scheda, menu, pause, timeout, opzioni univoche,
copertura degli itinerari e sintassi. Verificata la catena ffmpeg con
segnali sintetici di prova, senza presentarli come audio di produzione.
Il collaudo visivo nel browser non è stato eseguito in questo ambiente;
la conservazione del layout è verificata confrontando HTML e CSS.

La revisione va integrata in produzione soltanto insieme ai 400 MP3
verificati e al manifest `audio/secret-transmission/manifest-v2.json`.
