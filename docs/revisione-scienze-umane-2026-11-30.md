# Revisione Ferraris Arcade — Scienze umane I–IV

30 novembre 2026. Correzioni relative alla verifica del commit 797ed8ddcc4bb1d19d4b0f346445441ec3b5153c.

## Comportamento corretto

- Vero/falso e Causa/effetto: riparato lo schema dei dati in tutte le classi. Vero/falso mantiene 8 puntate da 5 risposte, con 6 frasi disponibili per argomento: la riserva permette di cambiare anche la quinta domanda senza esaurire la banca.
- Cronologie: 83 spiegazioni, eventi e date identificati con attenzione a prime edizioni, traduzioni e riedizioni. Date uguali ammesse; errore protetto registrato come errore; quarto errore all’ultima carta distinto dal completamento.
- Tutti i giochi a puntate: gli errori protetti non danno diritto al bonus perfetto. Cronometri sospesi quando la scheda è nascosta, conservando il tempo già trascorso.
- Personaggi: 72 biografie riviste e 288 indizi distinti, quattro per personaggio.
- Discipline: precisata la prospettiva quando oggetti o metodi sono condivisi; corretta l’attribuzione dello scaffolding.
- Autori: 80 sintesi esplicitamente presentate come parafrasi, con spiegazione e opera di riferimento. Autori mescolati, almeno tre diversi per puntata; titoli senza soluzione incorporata. Corretti sovrapposizioni, assoluti e duplicazioni.
- Rimozione, integrazione/regolazione in Durkheim, Maslow, Milgram, Montessori, Lorenz, globalizzazione e formulazioni metodologiche corretti secondo i rilievi della verifica.

I 20 blocchi CSS sono identici byte per byte agli originali. Conservati struttura, punteggi di base, numero di turni giocati, aiuti e avanzamento manuale dopo la spiegazione. Gli indici non richiedono modifiche.

## Verifica riproducibile

Eseguire dalla radice del repository:

```sh
node tools/test_arcade_scienze.cjs
```

La prova esegue il codice reale in un DOM simulato; esclude l’audio, ma verifica la sintassi dello script completo prima dell’esecuzione. Copre i 20 avvii, partite complete, aiuti, scudo, riepiloghi, bonus, quarto errore finale, date coincidenti, timeout e sospensione in secondo piano. Per il cambio domanda copre ciascuna delle cinque posizioni in ciascuna delle otto puntate, in tutte le classi. Verifica anche l’assenza di “undefined” nei contenuti renderizzati. Esito: 1768 controlli superati.

Limiti: il DOM simulato non certifica la resa grafica su ogni dispositivo; le parafrasi non sono citazioni letterali e non attestano una specifica traduzione o pagina. L’allineamento a una dispensa scolastica non fornita non è dichiarato garantito.

## Fonti di riferimento


- **F1 — APA, Repression:** https://dictionary.apa.org/repression
- **F2 — University of Chicago, The Durkheim Pages, Suicide (1897):** https://durkheim.uchicago.edu/Summaries/suicide.html
- **F3 — Yale University Library, Stanley Milgram papers (1933–1984):** https://hdl.handle.net/10079/fa/mssa.ms1406
- **F4 — Association Montessori Internationale, biografia:** https://montessori-ami.org/resource-library/facts/biography-maria-montessori
- **F5 — Università di Torino, documento di laurea Maria Velleda Farnè, 1878:** https://asut.unito.it/mostre/items/show/452
- **F6 — Asch, Opinions and Social Pressure, Scientific American, novembre 1955:** https://www.scientificamerican.com/article/opinions-and-social-pressure/ — copia del testo originale presso MIT: https://web.mit.edu/curhan/www/docs/Articles/15341_Readings/Influence_Compliance/Asch_1955_Opinions_and_social_pressure.pdf
- **F7 — Società Italiana di Psicologia Individuale, biografia Adler:** https://www.sipi-adler.it/biografia
- **F8 — MIT Press, Thought and Language, edizione 1962:** https://mitpress.mit.edu/9780262220033/thought-and-language/
- **F9 — LSE, cronologia del fieldwork di Malinowski:** https://www.lse.ac.uk/asset-library/Anthropology/Ancestors-Binder-Oct2025.pdf — contesto della partenza nel 1914: https://blogs.lse.ac.uk/lsehistory/2017/06/13/bronislaw-malinowski-lse-pioneer-of-social-anthropology/
- **F10 — Geertz, Deep Play, testo dell'autore pubblicato dall'American Academy of Arts and Sciences:** https://www.amacad.org/publication/daedalus/deep-play-notes-balinese-cockfight-1972
- **F11 — Norbert Elias Foundation, storia delle edizioni:** https://norbert-elias.com/wp-content/uploads/2023/06/03OnTheProcessOfCivilisation.pdf
- **F12 — University of Pennsylvania, bibliografia Merton, prima/seconda/terza edizione:** https://garfield.library.upenn.edu/histcomp/merton-rk_auth/index-so-2.html
- **F13 — Bibliografia ufficiale Manuel Castells / UOC:** https://www.manuelcastells.info/en/single-or-main-autor/page/4/index.html
- **F14 — University of Bath, registrazione dell'opera di Guy Standing:** https://researchportal.bath.ac.uk/en/publications/the-precariat-the-new-dangerous-class/
- **F15 — Wood, Bruner e Ross (1976), The Role of Tutoring in Problem Solving:** https://doi.org/10.1111/j.1469-7610.1976.tb00381.x — registrazione bibliografica: https://pubmed.ncbi.nlm.nih.gov/932126/
- **F16 — ISTAT, Linee guida per la qualità dei processi statistici, sezione sul campionamento:** https://www.istat.it/wp-content/uploads/2023/12/Linee-Guida-2.5-agosto-2018.pdf
- **F17 — Marx ed Engels, Manifesto del Partito Comunista, capitolo I:** https://www.marxists.org/archive/marx/works/1848/communist-manifesto/ch01.htm
- **F18 — Maslow (1943), A Theory of Human Motivation, testo originale nell'archivio York University:** https://psychclassics.yorku.ca/Maslow/motivation.htm
- **F19 — Cowan (2001), The Magical Number 4 in Short-Term Memory:** https://pubmed.ncbi.nlm.nih.gov/11515286/


- Fondation Jean Piaget, scheda della prima edizione 1936: https://www.fondationjeanpiaget.ch/fjp/site/presentation/index.php?DOCID=1177
- Ekman e Friesen (1971), Constants across Cultures in the Face and Emotion: https://pubmed.ncbi.nlm.nih.gov/5542557/
- Boas, The Mind of Primitive Man, prima edizione 1911: https://www.gutenberg.org/ebooks/71630

Le opere indicate nelle singole spiegazioni di Chi ha detto? sono riferimenti concettuali per le sintesi didattiche, non dichiarazioni di citazione testuale.
