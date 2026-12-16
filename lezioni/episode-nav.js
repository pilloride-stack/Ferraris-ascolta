/* Tasti "Episodio precedente" / "Episodio successivo" delle lezioni interattive.
   L'ordine degli episodi si cambia solo qui: una lista per classe, come sul sito.
   Ogni lista: cartella della lezione -> titolo mostrato sul tasto. */
(()=>{
  const PERCORSI={
    matematica:[
      [['mcd-mcm','MCD e mcm'],['proporzioni','Le proporzioni'],['prodotti-notevoli','Prodotti notevoli'],['scomposizione-polinomi','Scomposizione di polinomi'],['scomposizione-ruffini','Regola di Ruffini e scomposizione'],['divisione-polinomi','Divisione tra polinomi'],['equazioni-primo-grado','Equazioni di primo grado'],['disequazioni-primo-grado','Disequazioni di primo grado'],['frazioni-algebriche','Frazioni algebriche'],['radicali','Radicali'],['equazioni-secondo-grado','Equazioni di secondo grado'],['disequazioni-secondo-grado','Disequazioni di secondo grado'],['binomie-biquadratiche','Equazioni binomie e biquadratiche'],['equazioni-irrazionali','Equazioni irrazionali'],['disequazioni-irrazionali','Disequazioni irrazionali'],['sistemi-equazioni','Sistemi di equazioni'],['sistemi-disequazioni','Sistemi di disequazioni']],
      [['assi-punti','Assi cartesiani e punti'],['retta','La retta'],['parabola','La parabola'],['circonferenza','La circonferenza'],['ellisse','L’ellisse'],['iperbole','L’iperbole']],
      [['esponenziali','Esponenziali'],['logaritmi','Logaritmi'],['angoli','Gli angoli'],['funzioni-goniometriche','Funzioni goniometriche'],['relazioni-fondamentali','Relazioni fondamentali della goniometria'],['angoli-associati','Angoli associati'],['formule-goniometriche','Formule goniometriche'],['equazioni-goniometriche','Equazioni goniometriche'],['disequazioni-goniometriche','Disequazioni goniometriche'],['triangoli-rettangoli','Triangoli rettangoli'],['triangoli-qualsiasi','Triangoli qualsiasi']]
    ],
    fisica:[
      [['grandezze-fisiche','Grandezze fisiche e Sistema Internazionale'],['vettori','I vettori'],['moto-rettilineo','Moto rettilineo uniforme e moto vario'],['moto-uniformemente-accelerato','Il moto uniformemente accelerato'],['moto-circolare','Moto circolare, periodo e frequenza'],['accelerazione-centripeta','Accelerazione centripeta e forza centrifuga'],['principi-dinamica','I principi della dinamica'],['piano-inclinato','Equilibrio sul piano inclinato'],['forza-peso-leve','Forza peso, caduta libera e leve'],['lavoro-energia','Lavoro, potenza ed energia'],['domande-guida-1','Domande guida, parte 1'],['domande-guida-2','Domande guida, parte 2']],
      [['suono','Il suono'],['pressione-fluidi','La pressione e i fluidi'],['riflessione-rifrazione','Ottica geometrica: riflessione e rifrazione'],['specchi','Gli specchi: piano, concavo e convesso'],['lenti','Le lenti sottili e l’occhio'],['temperatura-calore','Temperatura, calore e dilatazione termica']],
      [['elettrizzazione','L’elettrizzazione dei corpi'],['legge-coulomb','La legge di Coulomb'],['campo-elettrico','Il campo elettrico'],['potenziale-elettrico','Il potenziale elettrico e i condensatori'],['corrente-ohm','La corrente elettrica e le leggi di Ohm'],['serie-parallelo','Resistori in serie e in parallelo, leggi di Kirchhoff'],['magnetismo','Magneti, campo magnetico ed esperienze storiche'],['lorentz-solenoide','Forza di Lorentz e campi magnetici delle correnti'],['domande-guida-quinta','Domande guida: elettricità e magnetismo']]
    ],
    chimica:[
      [['atomismo','La chimica e l’atomismo'],['modelli-atomici','I modelli atomici'],['configurazione-elettronica','La configurazione elettronica'],['numeri-quantici','I numeri quantici'],['proprieta-periodiche','Le proprietà periodiche'],['tavola-periodica','La tavola periodica'],['mole','La mole'],['stechiometria','Bilanciamenti e stechiometria'],['soluzioni','Le soluzioni'],['isotopi','Gli isotopi'],['ph','Il pH'],['legame-metallico','Il legame metallico']],
      [['ibridazione','L’ibridazione del carbonio'],['alcani','Gli alcani e la nomenclatura'],['alcheni-alchini','Alcheni, alchini, dieni e cicloalcani'],['aromatici','Gli idrocarburi aromatici'],['alcoli','Gli alcoli'],['aldeidi-chetoni-acidi','Aldeidi, chetoni, acidi carbossilici e isomeria']]
    ]
  };
  const parti=location.pathname.replace(/index\.html$/,'').split('/').filter(Boolean),cartella=parti.pop(),materia=parti.pop();
  const lista=(PERCORSI[materia]||[]).find(l=>l.some(([c])=>c===cartella));
  if(!lista)return;
  const i=lista.findIndex(([c])=>c===cartella),prima=lista[i-1],dopo=lista[i+1];
  const style=document.createElement('style');
  style.textContent='.ep-nav{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:28px}.ep-nav a{display:flex;flex-direction:column;justify-content:center;min-height:56px;padding:10px 16px;border-radius:14px;text-decoration:none;line-height:1.25;min-width:0}.ep-nav b{font-size:.95rem;font-weight:850}.ep-nav span{font-size:.85rem;font-weight:500;margin-top:3px;overflow-wrap:anywhere}.ep-nav .ep-next{grid-column:2;text-align:right}.ep-nav a:focus-visible{outline:3px solid #0a57b7;outline-offset:3px}.ep-fondo a{background:#0b478c;color:#fff}.ep-fondo .ep-prev{background:#fff;color:#0b478c;border:2px solid #0b478c}.ep-alto a{background:#ffffff18;color:#fff;border:1px solid #ffffff55}.ep-alto a:hover{background:#ffffff30}.ep-alto a:focus-visible{outline-color:#ffd21c}@media(max-width:560px){.ep-nav{gap:8px}body:has(.dg-dock) .ep-fondo{margin-bottom:70px}.ep-nav a{padding:9px 12px}}';
  document.head.append(style);
  const tasto=(ep,avanti)=>{
    const a=document.createElement('a'),b=document.createElement('b'),s=document.createElement('span');
    a.href='../'+ep[0]+'/';a.className=avanti?'ep-next':'ep-prev';a.rel=avanti?'next':'prev';
    b.textContent=avanti?'Successivo →':'← Precedente';s.textContent=ep[1];
    a.setAttribute('aria-label',(avanti?'Episodio successivo: ':'Episodio precedente: ')+ep[1]);
    a.append(b,s);return a;
  };
  const barra=posizione=>{
    const n=document.createElement('nav');n.className='ep-nav '+posizione;n.setAttribute('aria-label','Altri episodi');
    if(prima)n.append(tasto(prima,false));if(dopo)n.append(tasto(dopo,true));return n;
  };
  document.querySelector('header .hero')?.append(barra('ep-alto'));
  document.querySelector('main')?.append(barra('ep-fondo'));
})();
