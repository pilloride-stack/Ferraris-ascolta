/* Ferraris Arcade · Matematica IV — motore comune dei giochi sulla circonferenza goniometrica */
(function(){
const CSS=`*{box-sizing:border-box}html,body{max-width:100%;overflow-x:hidden}
body{margin:0;background:radial-gradient(circle at 50% 0,#155b98,#020711 65%);color:#fff;font-family:Arial,sans-serif;min-height:100vh}
.app{position:relative;width:100%;max-width:860px;margin:auto;padding:10px;overflow:hidden}
.tools{position:absolute;right:12px;top:12px;z-index:6;display:flex;gap:6px}
.menu{border:1px solid #62a9d6;border-radius:8px;background:#06264a;color:#fff;padding:10px 13px;font-weight:900;cursor:pointer}.menu.exit{border-color:#ffd21c;color:#ffd21c}
.brand{text-align:center;color:#bfe7ff;letter-spacing:5px;font-size:12px;margin-top:52px}
h1{margin:6px;text-align:center;color:#ffd21c;font-size:clamp(28px,6.6vw,62px);font-style:italic;line-height:.85;text-shadow:0 6px #765900,0 0 30px #ffd21c66}
.hud{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;margin:10px 0}
.hud div{min-width:0;overflow:hidden;text-align:center;background:#06264a;border:1px solid #3a7cac;border-radius:8px;padding:7px;font-size:clamp(11px,2.4vw,14px)}.hud b{display:block;color:#ffd21c;font-size:22px}
.game{position:relative;border:2px solid #ffd21c;border-radius:17px;overflow:hidden;background:#020915}
.mission{text-align:center;padding:12px 12px 10px;background:linear-gradient(90deg,#06172c,#0b478c,#06172c)}
.mission small{color:#52dcff;letter-spacing:3px;font-weight:900}
.mission strong{display:block;font-size:clamp(16px,3.6vw,22px);margin-top:6px;line-height:1.35}
.mission .formula{display:inline-block;margin-top:8px;border:1px solid #4a92c1;border-radius:20px;padding:4px 12px;background:#03152a;color:#bfe7ff;font-size:13px}
.stage{position:relative}canvas{display:block;width:100%;touch-action:manipulation}canvas.tap{cursor:crosshair}
.boom{position:absolute;font-size:50px;transform:translate(-50%,-50%) scale(.2);opacity:0;pointer-events:none}.boom.on{animation:boom .9s ease-out forwards}
.eq{text-align:center;font-size:clamp(17px,4vw,23px);font-weight:900;padding:9px 8px 2px;min-height:34px}.eq span{color:#ffd21c}
.controls{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;padding:10px 12px 4px}
.coef{flex:1 1 150px;max-width:220px;background:#061b31;border:1px solid #4a92c1;border-radius:10px;padding:8px;text-align:center}
.coef label{display:block;color:#ffd21c;font-weight:1000;font-size:19px;font-style:italic;margin-bottom:5px}
.coef .row{display:flex;gap:4px;align-items:center}
.coef button{flex:0 0 36px;height:40px;border:1px solid #62a9d6;border-radius:8px;background:#0b478c;color:#fff;font-size:22px;font-weight:900;cursor:pointer}
.coef input{min-width:0;flex:1;height:40px;border:1px solid #3a7cac;border-radius:8px;background:#020c18;color:#fff;text-align:center;font-size:19px;font-weight:900}
.choices{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;padding:10px 12px 4px}
.choices button{border:1px solid #4a92c1;border-radius:10px;background:#061b31;color:#fff;padding:13px 10px;font-weight:900;font-size:15px;cursor:pointer}
.choices button:hover{border-color:#ffd21c}.choices button.wrong{background:#5b1020;border-color:#ff526a}.choices button.right{background:#0f5b35;border-color:#5dff9c}
.actions{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;padding:8px 12px 12px}
.primary{border:0;border-radius:8px;background:#ffd21c;color:#06305e;padding:14px 26px;font-weight:1000;font-size:17px;box-shadow:0 5px #806400;cursor:pointer}
.primary:active{transform:translateY(3px);box-shadow:0 2px #806400}.primary:disabled{opacity:.45;cursor:default}
.secondary{border:1px solid #62a9d6;border-radius:8px;background:#06264a;color:#fff;padding:12px 16px;font-weight:900;cursor:pointer}
[hidden]{display:none!important}
.timer{height:8px;margin:0 12px 4px;border-radius:5px;background:#06264a;overflow:hidden}.timer i{display:block;height:100%;width:100%;background:linear-gradient(90deg,#ff526a,#ffd21c,#5dff9c);transform-origin:left}
.msg{text-align:center;padding:4px 14px 10px;font-weight:900;color:#cfe9f8;min-height:24px;line-height:1.4}.msg.ok{color:#5dff9c}.msg.ko{color:#ff7a8a}
.tip{margin:0 12px 14px;border-left:4px solid #ffd21c;background:#061b31;border-radius:8px;padding:10px 12px;line-height:1.45;color:#d7eaf8;font-size:15px}.tip ol{margin:6px 0 0;padding-left:20px}
.overlay{position:absolute;inset:0;z-index:4;display:grid;place-items:start center;text-align:center;padding:18px 15px;overflow-y:auto;background:radial-gradient(circle,#0b478cf4,#01040afd 72%)}
.game.menu-on>:not(.overlay){display:none!important}.game.menu-on>.overlay{position:relative;inset:auto;min-height:420px}
.card{width:min(640px,100%)}.card h2{margin:10px 0 14px;font-size:clamp(36px,8.5vw,70px);line-height:.85;color:#ffd21c;font-style:italic;text-shadow:0 7px #705400}
.card p{max-width:600px;margin:10px auto;line-height:1.45}.card small{color:#bfe7ff}
.modes{display:grid;gap:9px;width:min(520px,100%);margin:16px auto}
.modes button{display:flex;gap:12px;align-items:center;text-align:left;border:1px solid #4a92c1;border-radius:10px;background:#061b31;color:#fff;padding:11px 13px;cursor:pointer;font-size:15px}
.modes button:hover{border-color:#ffd21c}.modes button b{flex:0 0 34px;height:34px;display:grid;place-items:center;border-radius:50%;background:#ffd21c;color:#06305e;font-size:16px}
.modes button.camp{background:#ffd21c;color:#06305e;font-weight:1000;border-color:#ffd21c}.modes button.camp b{background:#06305e;color:#ffd21c}
.modes em{display:block;font-style:normal;color:#7fb4d6;font-size:12px;margin-top:2px}.modes button.camp em{color:#06305e}
.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:16px 0}.stats div{background:#06264a;border:1px solid #3a7cac;border-radius:8px;padding:10px}.stats b{display:block;color:#ffd21c;font-size:30px}
@keyframes boom{0%{transform:translate(-50%,-50%) scale(.2);opacity:1}60%{opacity:1}100%{transform:translate(-50%,-50%) scale(1.8);opacity:0}}
@keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}.shake{animation:shake .25s 2}
@media(max-width:640px){.tools{position:static;justify-content:center;margin:7px 0}.menu{padding:9px 11px}.brand{margin-top:4px;letter-spacing:3px}.hud{grid-template-columns:repeat(2,minmax(0,1fr))}
.controls{gap:6px;padding:10px 8px 4px;flex-wrap:nowrap}.coef{flex:1 1 0;max-width:none;min-width:0;padding:6px 5px}.coef .row{flex-wrap:wrap}.coef input{order:-1;flex:1 0 100%;font-size:17px;height:38px}.coef button{flex:1 1 0;height:36px;font-size:20px}}
.eq small{display:block;color:#7fb4d6;font-size:13px;font-weight:700;margin-top:3px}
.dial{display:flex;justify-content:center;align-items:center;gap:10px;padding:8px 12px 2px}
.dial button{width:64px;height:48px;border:1px solid #62a9d6;border-radius:10px;background:#0b478c;color:#fff;font-size:22px;font-weight:900;cursor:pointer;touch-action:manipulation}
.dial button:active{transform:translateY(2px)}
.ptools{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;padding:10px 12px 2px}
.ptools button{border:1px solid #62a9d6;border-radius:22px;background:#06264a;color:#fff;padding:10px 15px;font-weight:900;font-size:14px;cursor:pointer}
.ptools button.on{background:#ffd21c;color:#06305e;border-color:#ffd21c}
.phases{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;padding:10px 10px 0}
.phases span{border:1px solid #3a7cac;border-radius:20px;padding:5px 11px;font-size:13px;font-weight:900;color:#7fb4d6;background:#03152a}
.phases span.cur{border-color:var(--c);color:#fff;box-shadow:0 0 10px var(--c)}.phases span.done{border-color:#5dff9c;color:#5dff9c}
canvas.dialcv{cursor:grab;touch-action:none}`;

/* ---------- utilità ---------- */
const G={};
G.ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
G.pick=a=>a[Math.floor(Math.random()*a.length)];
G.shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
G.sqrtStr=function(n){let o=1,i=n;for(let k=2;k*k<=i;k++)while(i%(k*k)===0){i/=k*k;o*=k}return i===1?String(o):(o===1?'':o)+'√'+i};
G.fr=function(x){
  if(!isFinite(x)) return '∄';
  if(Math.abs(x)<1e-9) return '0';
  const s=x<0?'−':'';x=Math.abs(x);
  for(let d=1;d<=24;d++){const n=Math.round(x*d);if(Math.abs(n/d-x)<1e-7) return s+(d===1?n:n+'/'+d)}
  for(let d=1;d<=12;d++){const n=Math.round(x*x*d*d);if(Math.abs(Math.sqrt(n)/d-x)<1e-7){const r=G.sqrtStr(n);return s+(d===1?r:r+'/'+d)}}
  return s+String(Math.round(x*1000)/1000).replace('.',',');
};
G.same=(a,b)=>Math.abs(a-b)<1e-7;
G.gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a};
G.norm=d=>((d%360)+360)%360;
/* angolo in radianti come multiplo di π: 150 -> 5π/6 */
G.rad=function(d){if(d===0)return '0';const g=G.gcd(d,180);const n=d/g,q=180/g;return (n===1?'':n)+'π'+(q===1?'':'/'+q)};
G.deg=d=>d+'°';
/* funzioni goniometriche in gradi (∄ = NaN) */
G.F={
  sen:d=>{const v=Math.sin(d*Math.PI/180);return Math.abs(v)<1e-12?0:v},
  cos:d=>{const v=Math.cos(d*Math.PI/180);return Math.abs(v)<1e-12?0:v},
  tg:d=>{const c=Math.cos(d*Math.PI/180);if(Math.abs(c)<1e-9)return NaN;const v=Math.tan(d*Math.PI/180);return Math.abs(v)<1e-12?0:v}
};
G.NAME={sen:'sen',cos:'cos',tg:'tg'};
G.KSC=[-1,-Math.sqrt(3)/2,-Math.SQRT2/2,-1/2,0,1/2,Math.SQRT2/2,Math.sqrt(3)/2,1];
G.KTG=[-Math.sqrt(3),-1,-Math.sqrt(3)/3,0,Math.sqrt(3)/3,1,Math.sqrt(3)];
G.ANG=Array.from({length:24},(_,i)=>i*15);
G.ANG30_45=G.ANG.filter(d=>d%30===0||d%45===0);
/* soluzioni in [0°, 360°) di f(x) = k, tra i multipli di 15° */
G.solve=(f,k)=>G.ANG.filter(d=>{const v=G.F[f](d);return isFinite(v)&&G.same(v,k)});
/* testo "a·f x + b" con coefficienti anche irrazionali: G.term(2,'sen',-1) -> "2 sen x − 1" */
G.term=function(a,f,b,v){v=v||'x';const ca=G.same(a,1)?'':G.same(a,-1)?'−':G.fr(a);let s=ca+(ca&&ca!=='−'?' ':'')+G.NAME[f]+' '+v;
  if(b&&!G.same(b,0)) s+=(b<0?' − ':' + ')+G.fr(Math.abs(b));return s};
G.REL={'>':(v)=>v>1e-9,'≥':(v)=>v>-1e-9,'<':(v)=>v<-1e-9,'≤':(v)=>v<1e-9};
G.flip={'>':'<','<':'>','≥':'≤','≤':'≥'};
G.strict=r=>r==='>'||r==='<';
/* scrive la soluzione (archi e punti) come intervalli in [0, 2π) */
G.solText=function(seg,pt,v){v=v||'x';
  const el=[];for(let i=0;i<24;i++){el.push({t:'p',i,on:pt[i]});el.push({t:'s',i,on:seg[i]})}
  if(el.every(e=>e.on)) return '∀ '+v+' ∈ ℝ';
  if(!el.some(e=>e.on)) return 'nessuna soluzione: disequazione impossibile';
  const runs=[];let cur=null;el.forEach(e=>{if(e.on){if(!cur){cur={a:e,b:e};runs.push(cur)}else cur.b=e}else cur=null});
  const parts=runs.map(r=>{
    if(r.a===r.b&&r.a.t==='p') return v+' = '+G.rad(r.a.i*15);
    const lo=r.a.t==='p'?G.rad(r.a.i*15)+' ≤ ':G.rad(r.a.i*15)+' < ';
    const hi=r.b.t==='p'?' ≤ '+G.rad(r.b.i*15):' < '+(r.b.i===23?'2π':G.rad((r.b.i+1)*15));
    return lo+v+hi;
  });
  return parts.join(' &nbsp;∨&nbsp; ');
};
window.G4=G;

/* ---------- gioco ---------- */
window.Mat4Game=function(cfg){
  const st=document.createElement('style');st.textContent=CSS+(cfg.css||'');document.head.appendChild(st);
  const DIAL=cfg.mode==='dial';
  const verbs=Object.assign({fire:DIAL?'🔓 CLIC!':'✔ VERIFICA',ok:'🎯 GIUSTO!',miss:'Sbagliato!',endOk:'MISSIONE<br>COMPIUTA',endKo:'FINE<br>MISSIONE',unit:'Risolte',shots:'Tentativi',target:'Missione'},cfg.verbs||{});
  document.body.innerHTML=`<main class="app">
<div class="tools"><button class="menu" id="home">INIZIO</button><button class="menu" id="audio" role="switch" aria-checked="true">AUDIO ON</button><button class="menu exit" id="exit">ESCI</button></div>
<div class="brand">FERRARIS ARCADE · MATEMATICA IV</div><h1>${cfg.title}</h1>
<section class="hud"><div>Livello<b id="hLvl">–</b></div><div>${verbs.target}<b id="hTgt">–</b></div><div>${verbs.unit}<b id="hHit">0</b></div><div>${verbs.shots}<b id="hShot">0</b></div></section>
<section class="game menu-on" id="game">
<div class="mission"><small id="mTag"></small><strong id="mText"></strong><span class="formula" id="mFormula"></span></div>
<div class="phases" id="phases" hidden></div>
<div class="stage"><canvas id="cv"></canvas><div class="boom" id="boom">💥</div></div>
<div class="eq" id="eq"></div>
<div class="dial" id="dial" hidden><button id="ccw" aria-label="gira in senso antiorario">↺</button><button id="cw" aria-label="gira in senso orario">↻</button></div>
<div class="ptools" id="ptools" hidden><button id="tBrush" class="on">🖌 PENNELLO</button><button id="tEnds">⚪ ESTREMI</button><button id="tClear">🧽 CANCELLA</button></div>
<div class="actions"><button class="primary" id="fire"></button><button class="secondary" id="sol" hidden>Mostra soluzione</button><button class="primary" id="next" hidden>AVANTI ▶</button></div>
<div class="msg" id="msg"></div><div class="tip" id="tip" hidden></div>
<div class="overlay" id="start"><div class="card"><h2>${cfg.title}</h2>${cfg.intro}<div class="modes" id="modes"></div></div></div>
<div class="overlay" id="end" hidden><div class="card"><h2 id="endTitle"></h2><div class="stats"><div>${verbs.unit}<b id="eHit"></b></div><div>${verbs.shots}<b id="eShot"></b></div><div>Precisione<b id="eAcc"></b></div></div><p id="endText"></p><div class="actions"><button class="primary" id="again">NUOVA MISSIONE</button></div></div></div>
</section></main>`;
  const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
  const cv=$('#cv'),ctx=cv.getContext('2d');let W=0,H=0,R=100,cx=0,cy=0;
  let queue=[],idx=0,cur=null,hits=0,shots=0,miss=0,solved=false,sound=true,ac=null;
  /* stato manopola */
  let ang=0,found=[],wrongs=[],dragging=false,opened=false;
  /* stato pennello */
  let tool='brush',seg=[],ov=[],ph=0,doneRings=[],badSeg=[],badPt=[],showAll=false,paintAct=null,lastSeg=-1;
  const PX=x=>cx+x*R,PY=y=>cy-y*R;
  const polar=(d,r)=>({x:cx+r*Math.cos(d*Math.PI/180),y:cy-r*Math.sin(d*Math.PI/180)});
  /* --- disegno --- */
  function line(x1,y1,x2,y2,col,w,dash){ctx.save();ctx.strokeStyle=col;ctx.lineWidth=w||2;ctx.setLineDash(dash||[]);ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();ctx.restore()}
  function arc(r,d0,d1,col,w,glow){ctx.save();ctx.strokeStyle=col;ctx.lineWidth=w;ctx.lineCap='butt';if(glow){ctx.shadowColor=col;ctx.shadowBlur=12}ctx.beginPath();ctx.arc(cx,cy,r,-d0*Math.PI/180,-d1*Math.PI/180,true);ctx.stroke();ctx.restore()}
  function dot(x,y,r,fill,stroke,w){ctx.save();ctx.beginPath();ctx.arc(x,y,r,0,7);if(fill){ctx.fillStyle=fill;ctx.shadowColor=fill;ctx.shadowBlur=8;ctx.fill()}if(stroke){ctx.shadowBlur=0;ctx.strokeStyle=stroke;ctx.lineWidth=w||2;ctx.stroke()}ctx.restore()}
  function text(s,x,y,col,size,align,base){ctx.save();ctx.fillStyle=col||'#fff';ctx.font=`bold ${size||(W<500?11:13)}px Arial`;ctx.textAlign=align||'center';ctx.textBaseline=base||'middle';ctx.fillText(s,x,y);ctx.restore()}
  function cross(x,y,col){const r=W<500?6:8;ctx.save();ctx.strokeStyle=col||'#ff526a';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x-r,y-r);ctx.lineTo(x+r,y+r);ctx.moveTo(x+r,y-r);ctx.lineTo(x-r,y+r);ctx.stroke();ctx.restore()}
  function labelAt(d,s,col,off){const p=polar(d,R+(off||(W<500?20:26)));text(s,p.x,p.y,col||'#8fc3e6',W<500?10:12)}
  function base(){
    ctx.fillStyle='#020915';ctx.fillRect(0,0,W,H);
    ctx.save();ctx.strokeStyle='#0f2d4a';ctx.lineWidth=1;for(let g=-3;g<=3;g++){if(!g)continue;const x=PX(g*.5),y=PY(g*.5);ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke()}ctx.restore();
    line(0,cy,W,cy,'#bfe7ff66',1.5);line(cx,0,cx,H,'#bfe7ff66',1.5);
    text('x',W-10,cy-10,'#bfe7ff',12);text('y',cx+10,10,'#bfe7ff',12);
    ctx.save();ctx.strokeStyle='#123c66';ctx.lineWidth=DIAL?16:4;ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.stroke();ctx.restore();
    ctx.save();ctx.strokeStyle='#52dcff';ctx.lineWidth=2;ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.stroke();ctx.restore();
    G.ANG.forEach(d=>{const big=d%90===0,mid=d%30===0||d%45===0;const a=polar(d,R-(big?9:mid?6:4)),b=polar(d,R+(big?9:mid?6:4));line(a.x,a.y,b.x,b.y,big?'#ffd21c':mid?'#8fc3e6':'#3a7cac',big?2.5:1.5)});
    const lab=cur&&cur.labels!==undefined?cur.labels:'rad';
    if(lab==='rad') G.ANG30_45.forEach(d=>labelAt(d,G.rad(d)));
    else if(lab==='deg') G.ANG30_45.forEach(d=>labelAt(d,G.deg(d)));
    else if(lab==='axes-rad') [0,90,180,270].forEach(d=>labelAt(d,G.rad(d)));
    else if(lab==='axes-deg') [0,90,180,270].forEach(d=>labelAt(d,G.deg(d)));
  }
  /* linee guida: retta y = k (seno), x = k (coseno), retta tangente x = 1 (tangente) */
  function guide(gd,col){
    const k=gd.k;
    if(gd.f==='sen'){if(Math.abs(k)>1.6)return;line(PX(-1.45),PY(k),PX(1.45),PY(k),col,2,[7,5]);text('y = '+G.fr(k),PX(1.45),PY(k)-9,col,W<500?10:12,'right')}
    else if(gd.f==='cos'){if(Math.abs(k)>1.6)return;line(PX(k),PY(-1.35),PX(k),PY(1.35),col,2,[7,5]);text('x = '+G.fr(k),PX(k)+4,PY(-1.35)+2,col,W<500?10:12,'left','bottom')}
    else if(gd.f==='tg'){line(PX(1),0,PX(1),H,'#ff9f4388',1.5);const s=2.2;line(PX(-s),PY(-s*k),PX(s),PY(s*k),col,2,[7,5]);dot(PX(1),PY(k),4.5,col);text('T(1; '+G.fr(k)+')',PX(1)+7,PY(k)+(k>0?-10:12),col,W<500?10:12,'left')}
  }
  function drawDial(){
    (cur.guides||[]).forEach(g=>guide(g,'#ff3df2aa'));
    const P=polar(ang,R),c=G.F.cos(ang),s=G.F.sen(ang);
    if(cur.proj!==false&&!opened){line(cx,cy,PX(c),cy,'#52dcff',4);line(PX(c),cy,PX(c),PY(s),'#ff3df2',4);
      if(cur.tan&&Math.abs(c)>1e-9){const t=s/c;if(Math.abs(t)<3){line(cx,cy,PX(1),PY(t),'#ff9f4399',1.5,[4,4]);line(PX(1),cy,PX(1),PY(t),'#ff9f43',4)}}}
    wrongs.forEach(d=>{const p=polar(d,R);cross(p.x,p.y)});
    found.forEach(d=>{const p=polar(d,R);dot(p.x,p.y,8,'#5dff9c');const q=polar(d,R*.78);text(G.rad(d),q.x,q.y,'#5dff9c',W<500?11:13)});
    if(solved&&!opened) (cur.ans||[]).forEach(d=>{if(found.includes(d))return;const p=polar(d,R);dot(p.x,p.y,8,null,'#5dff9c',3);const q=polar(d,R*.78);text(G.rad(d),q.x,q.y,'#5dff9c',W<500?11:13)});
    if(opened){ctx.save();ctx.strokeStyle='#5dff9c';ctx.lineWidth=6;ctx.shadowColor='#5dff9c';ctx.shadowBlur=20;ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.stroke();ctx.restore();text('🔓',cx,cy,'#fff',W<500?44:60);return}
    line(cx,cy,P.x,P.y,'#ffd21c',4);dot(cx,cy,9,'#0b478c','#ffd21c',2);dot(P.x,P.y,W<500?11:13,'#ffd21c','#06305e',3);
  }
  function ringR(j){return R-(W<500?17:22)*(j+1)}
  function paintRing(r,sg,pt,col,w,ptsR){
    for(let i=0;i<24;i++) if(sg[i]) arc(r,i*15,i*15+15,col,w,true);
    for(let i=0;i<24;i++){const on=pt[i],adj=sg[i]||sg[(i+23)%24],both=sg[i]&&sg[(i+23)%24];if(!on&&!adj)continue;if(on&&both)continue;const p=polar(i*15,r);if(on)dot(p.x,p.y,ptsR,col,'#020915',2);else dot(p.x,p.y,ptsR,'#020915',col,2.5)}
  }
  function effPt(i){return ov[i]!==null?ov[i]:(seg[i]||seg[(i+23)%24])}
  function drawPaint(){
    const P=cur.phases[ph];
    if(!solved) (P.guides||[]).forEach(g=>guide(g,P.color+'cc'));
    doneRings.forEach((d,j)=>paintRing(ringR(j),d.seg,d.pt,cur.phases[j].color,W<500?7:9,W<500?4:5));
    if(solved){const F=cur.phases[cur.phases.length-1];if(showAll){paintRing(R,F.seg,F.pt,'#5dff9c',W<500?11:14,W<500?6:7)}else paintRing(R,seg,seg.map((_,i)=>effPt(i)),'#5dff9c',W<500?11:14,W<500?6:7);return}
    paintRing(R,seg,seg.map((_,i)=>effPt(i)),P.color,W<500?11:14,W<500?6:7);
    badSeg.forEach(i=>arc(R,i*15,i*15+15,'#ff526a',W<500?11:14,true));
    badPt.forEach(i=>{const p=polar(i*15,R);dot(p.x,p.y,W<500?10:12,null,'#ff526a',3)});
  }
  function draw(){if(!W)return;base();if(!cur)return;if(DIAL)drawDial();else drawPaint()}
  function resize(){const r=cv.parentElement.getBoundingClientRect();W=r.width;H=Math.min(Math.round(W*.86),520);const d=devicePixelRatio||1;cv.width=W*d;cv.height=H*d;cv.style.height=H+'px';ctx.setTransform(d,0,0,d,0,0);
    cx=W/2;cy=H/2;R=Math.min(W,H)/2*(cur&&cur.small?.5:.68);draw()}
  /* --- audio --- */
  function audio(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume()}catch(e){}}
  function tone(f,d,type,vol,slide){if(!sound||!ac)return;try{const o=ac.createOscillator(),g=ac.createGain();o.type=type||'sine';o.frequency.value=f;if(slide)o.frequency.exponentialRampToValueAtTime(slide,ac.currentTime+d);g.gain.value=vol||.15;g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch(e){}}
  const sfx={tick(){tone(1900,.025,'square',.035)},click(){tone(320,.06,'square',.14);setTimeout(()=>tone(180,.09,'square',.12),60)},
    win(){[523,659,784,1046].forEach((f,i)=>setTimeout(()=>tone(f,.26,'triangle',.17),i*90))},miss(){tone(210,.4,'square',.08,100)},
    brush(){tone(500+Math.random()*200,.04,'sine',.05)},step(){[660,880].forEach((f,i)=>setTimeout(()=>tone(f,.15,'triangle',.14),i*80))}};
  /* --- interazione --- */
  function evAngle(e){const r=cv.getBoundingClientRect();const x=e.clientX-r.left-cx,y=cy-(e.clientY-r.top);return {a:G.norm(Math.atan2(y,x)*180/Math.PI),d:Math.hypot(x,y)}}
  function setAng(a){const stp=cur.step||15;a=G.norm(Math.round(a/stp)*stp);if(a!==ang){ang=a;sfx.tick();readout();draw()}}
  function readout(){
    if(!cur)return;
    if(DIAL){const m=cur.readout||'both';const s=m==='deg'?'α = <span>'+G.deg(ang)+'</span>':m==='rad'?'α = <span>'+G.rad(ang)+'</span>':m==='none'?'':'x = <span>'+G.deg(ang)+'</span> = <span>'+G.rad(ang)+'</span>';
      $('#eq').innerHTML=s+(cur.ans&&cur.ans.length>1?'<small>🔑 scatti trovati: '+found.length+' / '+cur.ans.length+'</small>':'')}
    else{const P=cur.phases[ph];$('#eq').innerHTML=solved?'':(tool==='brush'?'🖌 Colora gli archi di <span>'+P.short+'</span>':'⚪ Tocca gli estremi: pieno = incluso, vuoto = escluso')}
  }
  cv.addEventListener('pointerdown',e=>{
    if(!cur||solved)return;audio();
    const {a,d}=evAngle(e);
    if(DIAL){dragging=true;cv.setPointerCapture(e.pointerId);setAng(a);return}
    if(d<R*.45||d>R+34)return;
    if(tool==='ends'){const k=Math.round(a/15)%24;ov[k]=!effPt(k);badSeg=[];badPt=[];sfx.tick();draw();return}
    const i=Math.floor(a/15)%24;paintAct=!seg[i];lastSeg=i;seg[i]=paintAct;cv.setPointerCapture(e.pointerId);badSeg=[];badPt=[];sfx.brush();draw();
  });
  cv.addEventListener('pointermove',e=>{
    if(!cur||solved)return;const {a}=evAngle(e);
    if(DIAL){if(dragging)setAng(a);return}
    if(paintAct===null)return;const i=Math.floor(a/15)%24;if(i===lastSeg)return;
    let diff=((i-lastSeg)+24)%24;const dir=diff<=12?1:-1;let k=lastSeg;
    while(k!==i){k=(k+dir+24)%24;seg[k]=paintAct}
    lastSeg=i;sfx.brush();draw();
  });
  const up=()=>{dragging=false;paintAct=null};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  $('#ccw').onclick=()=>{if(cur&&!solved){audio();setAng(ang+(cur.step||15))}};
  $('#cw').onclick=()=>{if(cur&&!solved){audio();setAng(ang-(cur.step||15))}};
  addEventListener('keydown',e=>{if(!cur||solved||!DIAL||$('#game').classList.contains('menu-on'))return;if(e.key==='ArrowLeft'||e.key==='ArrowUp'){setAng(ang+(cur.step||15));e.preventDefault()}if(e.key==='ArrowRight'||e.key==='ArrowDown'){setAng(ang-(cur.step||15));e.preventDefault()}if(e.key===' '||e.key==='Enter'){fire();e.preventDefault()}});
  function setTool(t){tool=t;$('#tBrush').classList.toggle('on',t==='brush');$('#tEnds').classList.toggle('on',t==='ends');readout()}
  $('#tBrush').onclick=()=>setTool('brush');$('#tEnds').onclick=()=>setTool('ends');
  $('#tClear').onclick=()=>{if(solved)return;seg=Array(24).fill(false);ov=Array(24).fill(null);badSeg=[];badPt=[];draw()};
  /* --- partita --- */
  function hud(){$('#hLvl').textContent=cur?cur.lvl:'–';$('#hTgt').textContent=queue.length?(idx+1)+'/'+queue.length:'–';$('#hHit').textContent=hits;$('#hShot').textContent=shots}
  function menu(on){$('#game').classList.toggle('menu-on',on);if(!on)setTimeout(resize,0)}
  function begin(m){hits=0;shots=0;idx=0;
    if(m==='camp'){queue=[];cfg.levels.forEach((l,i)=>{for(let k=0;k<(cfg.campaignEach||2);k++)queue.push(i+1)})}
    else queue=Array(cfg.perLevel||5).fill(+m);
    $('#start').hidden=true;$('#end').hidden=true;menu(false);load()}
  function gen(l){for(let i=0;i<3000;i++){const r=cfg.levels[l-1].gen(G);if(r){r.lvl=l;return r}}throw new Error('gen '+l)}
  function prepPhases(){cur.phases.forEach(P=>{P.seg=G.ANG.map(d=>P.test(d+7.5)===true);P.pt=G.ANG.map(d=>P.test(d)===true)})}
  function phaseStrip(){const box=$('#phases');if(DIAL||cur.phases.length<2){box.hidden=true;return}box.hidden=false;
    box.innerHTML=cur.phases.map((P,i)=>`<span class="${i<ph||solved?'done':i===ph?'cur':''}" style="--c:${P.color}">${i<ph||solved?'✔ ':''}${P.label}</span>`).join('')}
  function load(){
    cur=gen(queue[idx]);miss=0;solved=false;opened=false;found=[];wrongs=[];ang=cur.start||0;
    seg=Array(24).fill(false);ov=Array(24).fill(null);ph=0;doneRings=[];badSeg=[];badPt=[];showAll=false;
    if(!DIAL)prepPhases();
    const L=cfg.levels[cur.lvl-1];$('#mTag').textContent='LIVELLO '+cur.lvl+' · '+L.name;
    $('#mText').innerHTML=cur.text;$('#mFormula').innerHTML=cur.formula?'📘 '+cur.formula:'';$('#mFormula').hidden=!cur.formula;
    $('#msg').textContent='';$('#msg').className='msg';$('#tip').hidden=true;$('#next').hidden=true;$('#sol').hidden=true;
    $('#fire').hidden=false;$('#fire').disabled=false;$('#fire').textContent=cur.fireLabel||verbs.fire;
    $('#dial').hidden=!DIAL;$('#ptools').hidden=DIAL;cv.classList.toggle('dialcv',DIAL);if(!DIAL)setTool('brush');
    phaseStrip();resize();readout();hud();
  }
  function boomAt(x,y,e){const b=$('#boom');b.textContent=e||cfg.boom||'💥';b.style.left=x+'px';b.style.top=y+'px';b.classList.remove('on');void b.offsetWidth;b.classList.add('on')}
  function wrong(why){
    miss++;sfx.miss();$('#game').classList.remove('shake');void $('#game').offsetWidth;$('#game').classList.add('shake');
    $('#msg').innerHTML=verbs.miss+' '+(why||'');$('#msg').className='msg ko';
    $('#tip').innerHTML='💡 '+(cur.phases?cur.phases[ph].hint||cur.hint:cur.hint);$('#tip').hidden=false;
    if(miss>=2)$('#sol').hidden=false;draw();
  }
  function win(){
    solved=true;hits++;sfx.win();hud();
    if(DIAL){opened=true;boomAt(cx,cy,cfg.boom||'✨')}else{const p=polar(90,R);boomAt(p.x,p.y,cfg.boom||'✨')}
    $('#msg').innerHTML=cur.okMsg||verbs.ok;$('#msg').className='msg ok';
    $('#tip').innerHTML='📘 <b>Ricapitolando</b><ol>'+cur.steps.map(s=>'<li>'+s+'</li>').join('')+'</ol>';$('#tip').hidden=false;
    phaseStrip();readout();roundEnd();draw();
  }
  function fire(){
    if(solved||!cur)return;audio();
    if(DIAL){
      if(found.includes(ang)){$('#msg').innerHTML='🔑 Questo scatto l’hai già trovato: cerca gli altri!';$('#msg').className='msg';return}
      shots++;hud();sfx.click();
      if(cur.ans.includes(ang)){found.push(ang);wrongs=wrongs.filter(d=>d!==ang);
        if(found.length===cur.ans.length){win();return}
        $('#msg').innerHTML='✔ Scatto giusto ('+G.rad(ang)+')! Ne '+(cur.ans.length-found.length===1?'manca uno':'mancano '+(cur.ans.length-found.length));$('#msg').className='msg ok';readout();draw();return}
      if(!wrongs.includes(ang))wrongs.push(ang);wrong(cur.why?cur.why(ang):'');return;
    }
    shots++;hud();
    const P=cur.phases[ph];const ep=seg.map((_,i)=>effPt(i));
    badSeg=[];badPt=[];seg.forEach((s,i)=>{if(s&&!P.seg[i])badSeg.push(i)});
    const missSeg=P.seg.some((s,i)=>s&&!seg[i]);
    if(!badSeg.length&&!missSeg){ep.forEach((v,i)=>{if(v!==P.pt[i])badPt.push(i)})}
    if(!badSeg.length&&!missSeg&&!badPt.length){
      if(ph<cur.phases.length-1){doneRings.push({seg:P.seg.slice(),pt:P.pt.slice()});ph++;seg=Array(24).fill(false);ov=Array(24).fill(null);sfx.step();
        $('#msg').innerHTML='✔ Esatto! Ora colora: <b>'+cur.phases[ph].short+'</b>';$('#msg').className='msg ok';$('#tip').hidden=true;setTool('brush');phaseStrip();readout();draw();return}
      win();return}
    let why='';
    if(badSeg.length) why='Gli archi in rosso non sono soluzioni.'+(missSeg?' E manca ancora qualche arco.':'');
    else if(missSeg) why=seg.some(Boolean)?'Quello che hai colorato va bene, ma manca qualche arco.':'Non hai colorato niente: la disequazione ha soluzioni!';
    else why='Archi giusti! Ma controlla gli estremi cerchiati in rosso: usa ⚪ ESTREMI (pieno = incluso, vuoto = escluso).';
    if(!badSeg.length&&!missSeg&&!P.seg.some(Boolean)&&P.pt.some(Boolean)) why='Nessun arco, ma qualche punto isolato sì: usa ⚪ ESTREMI per segnarlo.';
    wrong(why);
  }
  function roundEnd(){$('#fire').hidden=true;$('#sol').hidden=true;$('#next').hidden=false;$('#next').textContent=idx+1<queue.length?'AVANTI ▶':'RISULTATI ▶'}
  function showSol(){
    solved=true;showAll=true;wrongs=[];badSeg=[];badPt=[];
    if(!DIAL){doneRings=cur.phases.slice(0,-1).map(P=>({seg:P.seg,pt:P.pt}));}
    draw();phaseStrip();readout();
    $('#tip').innerHTML='💡 <b>Soluzione</b><ol>'+cur.steps.map(s=>'<li>'+s+'</li>').join('')+'</ol>';$('#tip').hidden=false;$('#msg').textContent='';roundEnd();
  }
  function next(){idx++;if(idx<queue.length)load();else finish()}
  function finish(){
    $('#eHit').textContent=hits+'/'+queue.length;$('#eShot').textContent=shots;const acc=shots?Math.round(hits/shots*100):0;$('#eAcc').textContent=Math.min(acc,100)+'%';
    const all=hits===queue.length;$('#endTitle').innerHTML=all?verbs.endOk:verbs.endKo;
    $('#endText').textContent=all?(acc>=60?cfg.endBest:cfg.endGood):cfg.endRetry;$('#end').hidden=false;menu(true);scrollTo(0,0);
  }
  function home(){menu(true);cur=null;queue=[];$('#end').hidden=true;$('#start').hidden=false;hud()}
  $('#modes').innerHTML=`<button class="camp" data-mode="camp"><b>★</b><span>CAMPAGNA COMPLETA<em>${cfg.levels.length*(cfg.campaignEach||2)} missioni, tutti i livelli</em></span></button>`+cfg.levels.map((l,i)=>`<button data-mode="${i+1}"><b>${i+1}</b><span>${l.name}<em>${l.desc}</em></span></button>`).join('');
  $$('[data-mode]').forEach(b=>b.onclick=()=>{audio();begin(b.dataset.mode)});
  $('#fire').onclick=fire;$('#next').onclick=next;$('#sol').onclick=showSol;$('#again').onclick=home;$('#home').onclick=home;
  $('#audio').onclick=()=>{sound=!sound;$('#audio').textContent=sound?'AUDIO ON':'AUDIO OFF';$('#audio').setAttribute('aria-checked',sound);if(sound)audio()};
  $('#exit').onclick=()=>{if(window.opener&&!window.opener.closed){window.close();return}if(document.referrer&&document.referrer!==location.href){location.href=document.referrer;return}if(history.length>1){history.back();return}home()};
  addEventListener('resize',resize);resize();hud();
  window.__m4={get cur(){return cur},begin,fire,next,showSol,setAng,get found(){return found},get ph(){return ph},paint(arr,pts){seg=arr.slice();ov=pts?pts.slice():Array(24).fill(null);draw()}};
};
})();
