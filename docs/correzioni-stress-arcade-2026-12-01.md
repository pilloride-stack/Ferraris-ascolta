# Correzioni dopo lo stress test Ferraris Arcade

1 dicembre 2026. Base: d062d15decb368193ac2e52a3c0ddaca37230cf2.

## Risultato

Risolti i rilievi B01–B04, P01–P05, T01 e D01–D03 del rapporto sullo stress test, oltre ai collegamenti e alle immagini mancanti.

- Filosofia: adattati i personaggi al motore; difficoltà per tre fasce; spiegazioni per le 120 affermazioni originarie e una riserva per ciascun argomento. Ora il cambio domanda funziona anche sulla quinta frase.
- Arte: conservate otto puntate, completando i cinque argomenti iniziali con tre blocchi di quesiti e coppie distinti per classe. Aggiunta una riserva vero/falso per argomento.
- Tutti i motori a puntate interessati: correttezza, vite protette e fine per errori sono separate; un errore protetto non assegna il bonus perfetto. Le cronologie accettano eventi dello stesso anno.
- Cronometri: sospesi in secondo piano. Le implementazioni RAF conservano il tempo trascorso; quelle a intervallo non decrementano il conto alla rovescia a scheda nascosta.
- Coniuga: l’invio vuoto non arresta più il timer; la scadenza con campo vuoto registra l’errore e permette di proseguire; una risposta già valutata non viene conteggiata due volte.
- Opere d’arte: bloccati punti ripetuti, anche passando da Indietro; correzioni consultabili senza riassegnare premi. Esito al quarto errore, come da regole; scudo protegge la vita e mantiene la correzione didattica. Corretto anche il parsing di 1.000.000, precedentemente interpretato come 1000.
- Force Arena: otto domande distinte per ciascuna modalità, senza accorciare la partita.
- Cronologie: aggiunte spiegazioni ai 136 eventi che ne erano privi. Gli anni moderni di filosofia IV e V sono d.C., non a.C. Corrette alcune date e identificati in modo esplicito uscita materiale, frontespizio, inizio e completamento dei cantieri.
- Ripristinate tre immagini locali in Arte III, comprese l’immagine corretta del Principe dei gigli e l’indicazione che il bisonte è una riproduzione moderna. Crediti nel gioco e in arcade/arte/cliii/img/CREDITI.txt.
- Riparati i rimandi a un arcade/index.html inesistente con destinazioni locali già disponibili.

I blocchi CSS dei 69 HTML modificati sono identici byte per byte agli originali. Restano struttura, numero di turni, punteggi di base e aiuti approvati. Nessuna modifica ai cinque giochi inglesi o ai venti giochi di Scienze umane.

## Validazione

Il controllo di avvio passa per tutti i 115 giochi. Le quattro suite ripetute più i controlli mirati eseguono 90063 asserzioni e 3.280 sessioni simulate, senza rilievi residui nei percorsi verificati. Le prove aggiuntive controllano premi finali, ripetizione della risposta, ritorno a un’opera già affrontata, quarto errore e sostituzione della quinta frase nelle otto puntate.

Eseguire con Node.js dalla radice del repository:

```sh
node tools/test_arcade_regression.cjs
node tools/test_arcade_english.cjs
node tools/test_arcade_state.cjs
node tools/test_secret_transmission.cjs
node tools/test_secret_player.cjs
node tools/test_arcade_scienze.cjs
```

Il runner esce con errore se una suite rileva anomalie. I JSON sono prodotti in tools/arcade-regression. L’ambiente di test simula DOM, audio e temporizzazione: non certifica fluidità, collisioni fisiche o compatibilità con ogni dispositivo. Le fonti verificano le precisazioni indicate; questa modifica non pretende una certificazione bibliografica integrale di tutte le banche.

## Riferimenti delle precisazioni

- Stanford Encyclopedia of Philosophy: https://plato.stanford.edu/entries/wittgenstein/ ; https://plato.stanford.edu/entries/hegel/ ; https://plato.stanford.edu/archives/sum2017/entries/comte/ ; https://plato.stanford.edu/entries/bergson/
- Scheda istituzionale Cappella degli Scrovegni: https://cappellascrovegni.padovamusei.it/it/cappella-giotto/storia
- Gallerie degli Uffizi, Primavera (circa 1480): https://www.uffizi.it/opere/botticelli-primavera
- Musei Vaticani, Giudizio Universale (1536–1541): https://www.museivaticani.va/content/museivaticani/it/collezioni/musei/cappella-sistina/giudizio-universale.html
- Museo Canova, morte a Venezia nel 1822: https://www.museocanova.it/antonio-canova/biografia/
- Louvre, stele di Hammurabi (circa 1750 a.C.): https://www.louvre.fr/le-code-de-hammurabi
- Museo del Prado, Goya (1814; soggetto del 1808): https://www.museodelprado.es/en/the-collection/art-work/the-3rd-of-may-1808-in-madrid-or-the-executions/5e177409-2993-4240-97fb-847a02c6496c
- Heraklion Archaeological Museum, Principe dei gigli: https://www.heraklionmuseum.gr/en/exhibit/the-prince-of-the-lilies-fresco/
