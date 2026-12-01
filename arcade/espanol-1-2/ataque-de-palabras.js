(()=>{'use strict';
const $=s=>document.querySelector(s),shuffle=a=>{a=[...a];for(let i=a.length-1;i;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const q=(text,correct,wrong,topic,why)=>({text,correct,options:shuffle([correct,...wrong.filter(x=>x!==correct)]).slice(0,4),topic,why});
const pack=(name,description,questions)=>({name,description,questions});


const questions=(topic,description,items)=>pack(topic,description,items.map(x=>q(x[0],x[1],x[2],topic,x[3])));
function classOne(){
 return {
  lexicon:questions('VOCABULARIO Y ESPAÑA','Saluti, lessico di base, colori, calendario e comunità autonome',[
   ['¿Cómo se dice “buongiorno” en español?','Buenos días',['Buenas tardes','Buenas noches','Hasta luego'],'“Buenos días” si usa al mattino.'],
   ['¿Qué color significa “giallo”?','amarillo',['azul','verde','rojo'],'“Amarillo” significa giallo.'],
   ['¿Qué día viene después del lunes?','martes',['domingo','jueves','sábado'],'Dopo lunedì viene martedì: martes.'],
   ['¿Cómo se dice “inverno” en español?','el invierno',['el verano','el otoño','la primavera'],'“Invierno” è inverno.'],
   ['¿Cómo se escribe el número 16?','dieciséis',['diecisiete','sesenta','doce'],'Il numero sedici si scrive dieciséis.'],
   ['¿Cómo se dice “Come ti chiami?”?','¿Cómo te llamas?',['¿Cuántos años tienes?','¿De dónde eres?','¿Cómo estás?'],'Per chiedere il nome si dice “¿Cómo te llamas?”.'],
   ['¿Cuál es la capital de España?','Madrid',['Sevilla','Valencia','Santiago de Compostela'],'La capitale spagnola è Madrid.'],
   ['¿Cuántas comunidades autónomas tiene España?','diecisiete',['quince','diecinueve','veintiuna'],'La Spagna è suddivisa in diciassette comunità autonome.'],
   ['¿En qué comunidad autónoma está Santiago de Compostela?','Galicia',['Navarra','Andalucía','La Rioja'],'Santiago de Compostela si trova in Galizia.'],
   ['¿Qué saludo corresponde a “buonanotte”?','Buenas noches',['Buenos días','Buenas tardes','Hasta pronto'],'“Buenas noches” si usa la sera e la notte.']
  ]),
  presente:questions('PRESENTE DE INDICATIVO','Coniugazioni regolari e verbi frequenti',[
   ['Yo ___ español en clase. (hablar)','hablo',['hablas','habla','hablamos'],'Con yo, hablar termina in -o: hablo.'],
   ['Tú ___ en Trieste. (vivir)','vives',['vivo','vive','vivís'],'Con tú, vivir diventa vives.'],
   ['Nosotros ___ en casa. (comer)','comemos',['coméis','comen','como'],'Con nosotros, comer diventa comemos.'],
   ['Ella ___ una carta. (escribir)','escribe',['escribo','escribes','escriben'],'Ella richiede la terza persona singolare: escribe.'],
   ['Vosotros ___ mucho. (estudiar)','estudiáis',['estudian','estudiamos','estudias'],'Con vosotros, la desinenza è -áis.'],
   ['Mis amigos ___ al colegio a pie. (ir)','van',['vamos','vais','voy'],'Con mis amigos si usa van.'],
   ['Yo ___ una mochila azul. (tener)','tengo',['tiene','tienes','tenemos'],'Tener è irregolare con yo: tengo.'],
   ['¿Tú ___ la respuesta? (saber)','sabes',['sé','sabe','sabéis'],'Con tú, saber diventa sabes.'],
   ['La clase ___ a las ocho. (empezar)','empieza',['empiezo','empezamos','empiezan'],'Empezar cambia e in ie alla terza persona: empieza.'],
   ['Ellos ___ la tarea por la tarde. (hacer)','hacen',['hago','haces','hacemos'],'Con ellos, hacer diventa hacen.']
  ]),
  perfecto:questions('PRETÉRITO PERFECTO','Haber al presente più participio passato',[
   ['Hoy yo ___ los deberes. (terminar)','he terminado',['has terminado','había terminado','terminé'],'Il pretérito perfecto si forma con he + participio.'],
   ['Esta semana tú ___ mucho. (estudiar)','has estudiado',['ha estudiado','habías estudiado','estudiaste'],'Con tú, haber è has.'],
   ['Ella ___ una película. (ver)','ha visto',['ha veído','había visto','vio'],'Il participio irregolare di ver è visto.'],
   ['Nosotros ___ una carta. (escribir)','hemos escrito',['han escrito','habíamos escrito','escribimos'],'Il participio di escribir è escrito.'],
   ['Vosotros ___ la puerta. (abrir)','habéis abierto',['habéis abrido','habían abierto','abristeis'],'Il participio di abrir è abierto.'],
   ['Ellos ___ tarde. (volver)','han vuelto',['han volvido','habían vuelto','volvieron'],'Il participio di volver è vuelto.'],
   ['Yo ___ la verdad. (decir)','he dicho',['he decido','había dicho','dije'],'Il participio di decir è dicho.'],
   ['¿Tú ___ el museo? (visitar)','has visitado',['he visitado','habías visitado','visitaste'],'Con tú, si usa has visitado.'],
   ['María y Ana ___ una foto. (hacer)','han hecho',['han hacido','habían hecho','hicieron'],'Il participio irregolare di hacer è hecho.'],
   ['Esta mañana nosotros ___ temprano. (levantarse)','nos hemos levantado',['se han levantado','nos habíamos levantado','nos levantamos'],'Con nosotros, il pronome precede hemos: nos hemos levantado.']
  ]),
  imperfecto:questions('IMPERFECTO Y PLUSCUAMPERFECTO','Abitudini nel passato e azioni anteriori',[
   ['De niño, yo ___ al parque cada sábado. (ir)','iba',['fui','voy','había ido'],'L’imperfecto descrive un’abitudine passata: iba.'],
   ['Cuando era pequeña, Ana ___ en Madrid. (vivir)','vivía',['vivió','vive','había vivido'],'L’imperfecto descrive una situazione nel passato.'],
   ['Nosotros ___ la televisión por la noche. (ver)','veíamos',['vimos','vemos','habíamos visto'],'L’imperfecto di ver è veíamos.'],
   ['Antes, ellos ___ mucho deporte. (hacer)','hacían',['hicieron','hacen','habían hecho'],'L’imperfecto di hacer è hacían.'],
   ['Mi abuelo ___ muy paciente. (ser)','era',['fue','es','había sido'],'L’imperfecto di ser è era.'],
   ['Cuando llegué, tú ya ___ la cena. (preparar)','habías preparado',['has preparado','preparabas','preparaste'],'L’azione già conclusa si esprime con había + participio.'],
   ['Nosotros ya ___ el billete cuando llegó el autobús. (comprar)','habíamos comprado',['hemos comprado','comprábamos','compramos'],'Con nosotros, pluscuamperfecto: habíamos comprado.'],
   ['Ella nunca ___ en Galicia antes del viaje. (estar)','había estado',['ha estado','estaba','estuvo'],'Prima di un altro evento passato: había estado.'],
   ['Vosotros ___ en la plaza cuando empezó a llover. (esperar)','esperabais',['esperasteis','esperáis','habíais esperado'],'L’azione in corso fa da sfondo: esperabais.'],
   ['Ellos ya ___ cuando sonó el teléfono. (salir)','habían salido',['han salido','salían','salieron'],'Il participio di salir è salido; con ellos: habían salido.']
  ]),
  estructuras:questions('ESTRUCTURAS Y COMPARACIONES','Ser/estar, hay/está, muy/mucho, por/para e confronti',[
   ['Mi hermana ___ médica. (ser/estar)','es',['está','hay','tiene'],'Si usa ser per professione.'],
   ['La sopa ___ caliente. (ser/estar)','está',['es','hay','tiene'],'Si usa estar per uno stato temporaneo.'],
   ['En la mesa ___ tres libros. (hay/está)','hay',['están','está','tienen'],'Hay introduce l’esistenza di qualcosa.'],
   ['La biblioteca ___ al lado del museo. (hay/está)','está',['hay','es','tiene'],'Estar indica dove si trova un luogo specifico.'],
   ['Mi hermano ___ quince años. (haber/tener)','tiene',['es','hay','está'],'In spagnolo l’età si esprime con tener.'],
   ['Estudio ___ para el examen. (muy/mucho)','mucho',['muy','muchos','mucha'],'Mucho accompagna il verbo estudiar.'],
   ['El ejercicio es ___ difícil. (muy/mucho)','muy',['mucha','muchos','más'],'Muy precede un aggettivo.'],
   ['Le ___ a la profesora qué hora es y le ___ un lápiz. (preguntar/pedir)','pregunto / pido',['pido / pregunto','pregunto / pregunto','pido / pido'],'Per chiedere un’informazione si usa preguntar; per chiedere un oggetto, pedir.'],
   ['Estudio ___ aprobar el examen; por la tarde paseo ___ el parque. (por/para)','para / por',['por / para','para / para','por / por'],'Para indica lo scopo; por indica il luogo attraversato.'],
   ['El tren es ___ rápido que el autobús. (comparativo)','más',['muy','el más','tan'],'La struttura comparativa è más + aggettivo + que.']
  ])
 };
}
function classTwo(){
 return {
  indefinidoRegular:questions('PRETÉRITO INDEFINIDO · REGULARES','Azioni concluse nel passato',[
   ['Ayer yo ___ con mi profesora. (hablar)','hablé',['hablaba','he hablado','hablaré'],'Ayer indica un momento concluso: pretérito indefinido, hablé.'],
   ['El sábado tú ___ en casa. (comer)','comiste',['comías','has comido','comerás'],'Con tú, comer al indefinido termina en -iste.'],
   ['La semana pasada ella ___ una carta. (escribir)','escribió',['escribía','ha escrito','escribirá'],'Con ella, escribir diventa escribió.'],
   ['El año pasado nosotros ___ en Madrid. (vivir)','vivimos',['vivíamos','hemos vivido','viviremos'],'La forma nosotros de vivir al indefinido è vivimos.'],
   ['Anoche vosotros ___ una película. (mirar)','mirasteis',['mirabais','habéis mirado','miraréis'],'Con vosotros, mirar termina in -asteis.'],
   ['Ayer mis amigos ___ al museo. (visitar)','visitaron',['visitaban','han visitado','visitarán'],'Con ellos, visitar termina in -aron.'],
   ['El lunes yo ___ muy temprano. (llegar)','llegué',['llegaba','he llegado','llegaré'],'Llegar cambia la c in qu alla prima persona: llegué.'],
   ['El mes pasado tú ___ una mochila. (comprar)','compraste',['comprabas','has comprado','comprarás'],'Con tú, comprar termina in -aste.'],
   ['En 2025 ellos ___ español. (estudiar)','estudiaron',['estudiaban','han estudiado','estudiarán'],'Una data passata e conclusa richiama estudiar al indefinido.'],
   ['Ayer la clase ___ a las nueve. (terminar)','terminó',['terminaba','ha terminado','terminará'],'La terza persona singolare di terminar è terminó.']
  ]),
  indefinidoIrregular:questions('PRETÉRITO INDEFINIDO · IRREGULARES','Forme irregolari più frequenti',[
   ['Ayer yo ___ a casa tarde. (ir)','fui',['iba','he ido','iré'],'La prima persona di ir all’indefinido è fui.'],
   ['El verano pasado nosotros ___ a Galicia. (ser/ir)','fuimos',['íbamos','hemos ido','iremos'],'La forma fuimos vale per ser e ir.'],
   ['Ella ___ la verdad. (decir)','dijo',['deció','ha dicho','decía'],'La terza persona di decir è dijo.'],
   ['Tú ___ la puerta. (hacer)','hiciste',['haciste','has hecho','hacías'],'La radice di hacer al passato è hic-.'],
   ['Ayer él ___ el tren. (tener)','tuvo',['tenió','ha tenido','tenía'],'La forma di tener con él è tuvo.'],
   ['Mis padres ___ en el hotel. (estar)','estuvieron',['estaban','han estado','estarán'],'Estar al indefinido usa la radice estuv-.'],
   ['El sábado Marta ___ a las ocho. (venir)','vino',['venió','ha venido','venía'],'Venir al indefinido: vino.'],
   ['Vosotros ___ la respuesta. (saber)','supisteis',['sabisteis','habéis sabido','sabíais'],'La radice di saber al indefinido è sup-.'],
   ['Yo ___ terminar el ejercicio. (poder)','pude',['podí','he podido','podré'],'Poder al indefinido: pude.'],
   ['Ellos ___ el autobús. (poner)','pusieron',['ponieron','han puesto','ponían'],'La forma ellos di poner è pusieron.']
  ]),
  futuro:questions('FUTURO','Forme regolari e radici irregolari',[
   ['Mañana yo ___ con mi tutor. (hablar)','hablaré',['hablé','hablaba','he hablado'],'Il futuro regolare conserva l’infinito e aggiunge -é.'],
   ['La semana que viene tú ___ en el examen. (participar)','participarás',['participaste','participabas','has participado'],'Con tú, la desinenza del futuro è -ás.'],
   ['El próximo año ella ___ español. (estudiar)','estudiará',['estudió','estudiaba','ha estudiado'],'Con ella, il futuro termina in -á.'],
   ['En verano nosotros ___ en Galicia. (vivir)','viviremos',['vivimos','vivíamos','hemos vivido'],'Con nosotros, la desinenza del futuro è -emos.'],
   ['Mañana vosotros ___ temprano. (salir)','saldréis',['saliréis','salisteis','salíais'],'Salir ha la radice irregolare saldr-.'],
   ['Ellos ___ la verdad. (decir)','dirán',['decirán','dijeron','decían'],'Decir al futuro usa la radice dir-.'],
   ['Yo ___ los deberes esta tarde. (hacer)','haré',['haceré','hice','hacía'],'Hacer al futuro usa la radice har-.'],
   ['¿Tú ___ venir mañana? (poder)','podrás',['poderás','pudiste','podías'],'Poder al futuro usa la radice podr-.'],
   ['Nosotros ___ tiempo para visitar el museo. (tener)','tendremos',['teneremos','tuvimos','teníamos'],'Tener al futuro usa la radice tendr-.'],
   ['La profesora ___ a las diez. (llegar)','llegará',['llegó','llegaba','ha llegado'],'Llegar al futuro segue la forma regolare llegar + á.']
  ]),
  repaso:questions('REPASO DE GRAMÁTICA','Scelta del tempo e strutture già studiate',[
   ['Hoy nosotros ___ el museo. (visitar, pretérito perfecto)','hemos visitado',['visitamos','visitábamos','visitaremos'],'Hoy, periodo ancora collegato al presente: pretérito perfecto.'],
   ['Ayer nosotros ___ el museo. (visitar, indefinido)','visitamos',['hemos visitado','visitábamos','visitaremos'],'Ayer indica un passato concluso: indefinido.'],
   ['De pequeño, yo ___ en Trieste. (vivir, imperfecto)','vivía',['viví','he vivido','viviré'],'Un’abitudine o una situazione nel passato usa l’imperfecto.'],
   ['Mañana yo ___ a mi abuela. (visitar, futuro)','visitaré',['visité','visitaba','he visitado'],'Mañana indica il futuro.'],
   ['La ciudad ___ muy antigua. (ser/estar)','es',['está','hay','tiene'],'Ser descrive una caratteristica essenziale della città.'],
   ['El albergue ___ cerca de la catedral. (ser/estar)','está',['es','hay','tiene'],'Estar indica la posizione dell’albergue.'],
   ['Caminamos ___ el parque para llegar al centro. (por/para)','por',['para','muy','mucho'],'Por indica il luogo attraversato.'],
   ['Este camino es ___ largo que el otro. (comparativo)','menos',['muy','mucho','el menos'],'La struttura è menos + aggettivo + que.'],
   ['Mientras caminábamos, de repente ___ a llover. (empezar)','empezó',['empezaba','ha empezado','empezará'],'L’azione improvvisa che interrompe un’azione in corso usa il pretérito indefinido.'],
   ['¿___ una farmacia cerca? (hay/está)','Hay',['Está','Es','Tiene'],'Hay introduce un luogo o servizio che esiste.']
  ]),
  camino:questions('CAMINO DE SANTIAGO','Rotte, tappe e lessico del pellegrinaggio',[
   ['¿Dónde termina tradicionalmente el Camino de Santiago?','Santiago de Compostela',['Madrid','Barcelona','Sevilla'],'Il percorso termina a Santiago de Compostela.'],
   ['¿Qué símbolo suele llevar el peregrino?','la concha de vieira',['la corona','la llave','la bandera roja'],'La concha de vieira è il simbolo tradizionale del pellegrino.'],
   ['¿Cuál es la ruta más conocida?','el Camino Francés',['el Camino Romano','la Ruta de Madrid','el Camino Central'],'Il Camino Francés è il percorso più conosciuto.'],
   ['¿Qué ruta sigue la costa cantábrica?','el Camino del Norte',['el Camino Francés','la Vía de la Plata','el Camino Interior'],'Il Camino del Norte segue la costa cantabrica.'],
   ['¿Qué ruta parte de Portugal?','el Camino Portugués',['el Camino del Norte','el Camino Francés','la Vía de la Plata'],'Il Camino Portugués parte dal Portogallo.'],
   ['¿Qué ruta histórica parte de Sevilla?','la Vía de la Plata',['el Camino Francés','el Camino del Norte','el Camino Portugués'],'La Vía de la Plata attraversa la Spagna da sud verso nord.'],
   ['¿En qué comunidad autónoma está Santiago?','Galicia',['Navarra','Cataluña','Andalucía'],'Santiago de Compostela si trova in Galizia.'],
   ['¿Cómo se llama el alojamiento para peregrinos?','el albergue',['la oficina','la estación','el museo'],'Albergue è un alloggio per pellegrini.'],
   ['¿Qué lleva el peregrino en la espalda?','la mochila',['la concha','la catedral','la etapa'],'La mochila è lo zaino.'],
   ['¿Qué significa “la etapa” en una ruta?','una parte del recorrido diario',['un billete de tren','una comida','una señal de tráfico'],'La tappa è una parte del percorso giornaliero.']
  ])
 };
}
const banks={1:classOne(),2:classTwo()};

let deck=[],n=0,score=0,combo=0,lives=3,level=1,category='mixed',locked=true,silent=false,best=0,deadline=0,timerRAF=0,transitionTimer=0,pausedRemaining=0,reviewing=false,reviewDelay=0,pausedReview=false;
const recordKey=()=>`ferraris-es-ataque-best-${level}-${category}`;
function readBest(){try{return +localStorage.getItem(recordKey())||0}catch(e){return 0}}
const fx=$('#fx'),ctx=fx.getContext('2d'),arena=$('.arena');let particles=[];
function sizeFX(){const d=Math.min(devicePixelRatio||1,2),r=arena.getBoundingClientRect();fx.width=r.width*d;fx.height=r.height*d;ctx.setTransform(d,0,0,d,0,0)}new ResizeObserver(sizeFX).observe(arena);
function burst(el,ok){const a=arena.getBoundingClientRect(),b=el.getBoundingClientRect(),x=b.left-a.left+b.width/2,y=b.top-a.top+b.height/2;for(let i=0;i<(ok?70:35);i++){const z=Math.random()*6.28,s=60+Math.random()*280;particles.push({x,y,vx:Math.cos(z)*s,vy:Math.sin(z)*s,t:.7+Math.random()*.5,c:ok?(Math.random()>.35?'#ffd21c':'#fff'):'#ff5267'})}}
function fxLoop(){ctx.clearRect(0,0,fx.clientWidth,fx.clientHeight);particles=particles.filter(p=>p.t>0);for(const p of particles){p.x+=p.vx*.016;p.y+=p.vy*.016;p.vy+=180*.016;p.t-=.016;ctx.globalAlpha=Math.max(0,p.t);ctx.fillStyle=p.c;ctx.fillRect(p.x,p.y,4,4)}ctx.globalAlpha=1;requestAnimationFrame(fxLoop)}fxLoop();
let ac;function sound(ok){if(silent)return;try{ac=ac||new AudioContext;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type=ok?'square':'sawtooth';o.frequency.setValueAtTime(ok?280:150,t);o.frequency.exponentialRampToValueAtTime(ok?900:55,t+.25);g.gain.setValueAtTime(.06,t);g.gain.exponentialRampToValueAtTime(.001,t+.3);o.connect(g).connect(ac.destination);o.start();o.stop(t+.31)}catch(e){}}

function selectClass(l){clearTimeout(transitionTimer);level=l;const groups=banks[l];$('#categoryTitle').textContent=l===1?'MISIONES DE PRIMERA':'MISIONES DE SEGUNDA';$('#categoryIntro').textContent='Scegli l’argomento da allenare. L’attacco misto combina tutte le categorie della classe.';$('#categoryGrid').innerHTML=Object.entries(groups).map(([key,g])=>`<button class="category" data-category="${key}"><b>${g.name}</b><small>${g.description}<br>${g.questions.length} missioni</small></button>`).join('')+`<button class="category mixed" data-category="mixed"><b>ATAQUE MIXTO</b><small>Tutti gli argomenti della classe<br>${Object.values(groups).reduce((s,g)=>s+g.questions.length,0)} missioni</small></button>`;$('#start').hidden=true;$('#categories').hidden=false;locked=true}
function start(cat){clearTimeout(transitionTimer);reviewing=false;category=cat;const groups=banks[level],source=cat==='mixed'?Object.values(groups).flatMap(g=>g.questions):groups[cat].questions;deck=shuffle(source).slice(0,10).map(x=>({...x,options:shuffle(x.options)}));n=score=combo=0;lives=3;best=readBest();$('#best').textContent=best;$('#categories').hidden=true;$('#modal').hidden=true;$('#bar').style.width='0';load();hud()}
function load(){cancelAnimationFrame(timerRAF);if(n>=deck.length||lives<=0)return end();reviewing=false;const x=deck[n];$('#topic').textContent='TEMA · '+x.topic;$('#question').textContent=x.text;$('#answers').innerHTML=x.options.map((v,i)=>`<button class="choice" style="--delay:${i*.08}s" data-v="${v.replaceAll('"','&quot;')}"><span class="key">OPCIÓN ${i+1}</span>${v}</button>`).join('');$('#feedback').textContent='Scegli la risposta corretta. Usa i tasti 1–4.';$('#bar').style.width=n*10+'%';deadline=performance.now()+12000;locked=false;tick()}
function tick(){if(locked)return;const left=Math.max(0,(deadline-performance.now())/12000);$('#timerBar').style.transform=`scaleX(${left})`;if(!left){locked=true;combo=0;lives--;arena.classList.remove('hit');void arena.offsetWidth;arena.classList.add('hit');const x=deck[n];[...document.querySelectorAll('.choice')].find(b=>b.dataset.v===x.correct)?.classList.add('correct');$('#feedback').textContent='Tempo scaduto. Risposta corretta: '+x.correct+'. '+x.why;$('#live').textContent=$('#feedback').textContent;sound(false);hud();reviewing=true;reviewDelay=Math.max(9000,Math.min(18000,x.why.split(/\s+/).length*400));scheduleReview();return}timerRAF=requestAnimationFrame(tick)}
function answer(v,el){if(locked)return;locked=true;cancelAnimationFrame(timerRAF);const x=deck[n],ok=v===x.correct;burst(el,ok);if(ok){combo++;score+=100*Math.min(5,1+Math.floor(combo/3));el.classList.add('correct');$('#laser').classList.remove('fire');void $('#laser').offsetWidth;$('#laser').classList.add('fire');if(combo>=3){$('#comboFlash').textContent=`×${Math.min(5,1+Math.floor(combo/3))} RACHA`;$('#comboFlash').classList.remove('on');void $('#comboFlash').offsetWidth;$('#comboFlash').classList.add('on')}$('#feedback').textContent=`¡ACIERTO! ${x.why}`}else{combo=0;lives--;el.classList.add('wrong');arena.classList.remove('hit');void arena.offsetWidth;arena.classList.add('hit');[...document.querySelectorAll('.choice')].find(b=>b.dataset.v===x.correct)?.classList.add('correct');$('#feedback').textContent=`Risposta errata. La soluzione è: ${x.correct}. ${x.why}`}sound(ok);$('#live').textContent=$('#feedback').textContent;hud();reviewing=true;reviewDelay=Math.max(9000,Math.min(18000,x.why.split(/\s+/).length*400));scheduleReview()}
function scheduleReview(){clearTimeout(transitionTimer);transitionTimer=setTimeout(()=>{n++;load()},reviewDelay)}
function hud(){$('#score').textContent=score;$('#combo').textContent='×'+Math.min(5,1+Math.floor(combo/3));$('#lives').textContent='♥'.repeat(lives)+'♡'.repeat(3-lives);$('#wave').textContent=Math.min(n+1,10)+'/10'}
function end(){locked=true;reviewing=false;$('#bar').style.width='100%';if(score>best){best=score;try{localStorage.setItem(recordKey(),best)}catch(e){}$('#best').textContent=best}$('#modalTitle').textContent=lives?'MISIÓN COMPLETADA':'FIN DE LA PARTIDA';$('#modalText').textContent=`${score} punti · ${n} attacchi intercettati su 10 · record della categoria: ${best}.`;$('#resume').textContent='VOLVER A JUGAR';$('#modal').hidden=false;$('#resume').onclick=()=>start(category)}
function pause(){if(!$('#start').hidden||!$('#categories').hidden||!$('#modal').hidden)return;clearTimeout(transitionTimer);pausedReview=reviewing;pausedRemaining=Math.max(0,deadline-performance.now());locked=true;cancelAnimationFrame(timerRAF);$('#modalTitle').textContent='PAUSA';$('#modalText').textContent='La missione è sospesa.';$('#resume').textContent='REANUDAR';$('#modal').hidden=false;$('#resume').onclick=()=>{$('#modal').hidden=true;if(pausedReview){locked=true;scheduleReview()}else{deadline=performance.now()+pausedRemaining;locked=false;tick()}}}
function menu(){if(!$('#start').hidden)return;reviewing=false;clearTimeout(transitionTimer);cancelAnimationFrame(timerRAF);locked=true;$('#modal').hidden=true;$('#categories').hidden=false;$('#feedback').textContent='Scegli una nuova missione.';$('#answers').innerHTML='';$('#question').textContent='Missione interrotta';$('#topic').textContent='ELIGE UNA CATEGORÍA';$('#bar').style.width='0'}

$('#answers').onclick=e=>{const b=e.target.closest('.choice');if(b)answer(b.dataset.v,b)};
$('#categoryGrid').onclick=e=>{const b=e.target.closest('[data-category]');if(b)start(b.dataset.category)};
$('#backToClass').onclick=()=>{$('#categories').hidden=true;$('#start').hidden=false};
document.querySelectorAll('[data-level]').forEach(b=>b.onclick=()=>selectClass(+b.dataset.level));
document.addEventListener('keydown',e=>{if(!e.repeat&&!locked&&/^[1-4]$/.test(e.key))document.querySelectorAll('.choice')[+e.key-1]?.click();if(e.key==='Escape')pause()});
$('#pause').onclick=pause;$('#menu').onclick=menu;$('#sound').onclick=()=>{silent=!silent;$('#sound').textContent=silent?'SONIDO: NO':'SONIDO: SÍ';$('#sound').setAttribute('aria-pressed',silent)};
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
$('#best').textContent='—';
})();

