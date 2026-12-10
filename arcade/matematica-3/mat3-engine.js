/* Ferraris Arcade · Matematica III — motore comune dei giochi sul piano cartesiano */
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
.mission .formula{display:inline-block;max-width:100%;margin-top:8px;border:1px solid #4a92c1;border-radius:20px;padding:7px 12px;background:#03152a;color:#bfe7ff;font-size:clamp(16px,2.3vw,19px);font-weight:800;line-height:1.35;white-space:normal}
.stage{position:relative}canvas{display:block;width:100%;touch-action:manipulation}canvas.tap{cursor:crosshair}
.boom{position:absolute;font-size:50px;transform:translate(-50%,-50%) scale(.2);opacity:0;pointer-events:none}.boom.on{animation:boom .9s ease-out forwards}
.eq{text-align:center;font-size:clamp(17px,4vw,23px);font-weight:900;padding:9px 8px 2px;min-height:34px}.eq span{color:#ffd21c}
.controls{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;padding:10px 12px 4px}
.coef{flex:1 1 150px;max-width:220px;background:#061b31;border:1px solid #4a92c1;border-radius:10px;padding:8px;text-align:center}
.coef label{display:block;color:#ffd21c;font-weight:1000;font-size:19px;font-style:italic;margin-bottom:5px}
.coef .row{display:flex;gap:4px;align-items:center}
.coef button{flex:0 0 36px;height:40px;border:1px solid #62a9d6;border-radius:8px;background:#0b478c;color:#fff;font-size:22px;font-weight:900;cursor:pointer}
.coef input{min-width:0;flex:1;height:40px;border:1px solid #3a7cac;border-radius:8px;background:#020c18;color:#fff;text-align:center;font-size:19px;font-weight:900}
.chips{display:grid;grid-template-columns:1fr 1fr;gap:5px}.chips button{flex:none!important;width:auto!important;height:auto!important;min-height:42px;font-size:17px!important;padding:6px 4px;border:1px solid #62a9d6;border-radius:8px;background:#020c18!important;color:#fff;font-weight:900;cursor:pointer}.chips button.on{background:#ffd21c!important;color:#06305e;border-color:#ffd21c}.chips button.wrong{background:#5b1020!important;border-color:#ff526a}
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
.controls{gap:6px;padding:10px 8px 4px;flex-wrap:nowrap}.coef{flex:1 1 0;max-width:none;min-width:0;padding:6px 5px}.coef .row{flex-wrap:wrap}.coef input{order:-1;flex:1 0 100%;font-size:17px;height:38px}.coef button{flex:1 1 0;height:36px;font-size:20px}}`;

/* ---------- utilità matematiche condivise ---------- */
const M={};
M.ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
M.pick=a=>a[Math.floor(Math.random()*a.length)];
M.shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
M.fr=function(x){
  if(!isFinite(x)) return '?';
  if(Math.abs(x)<1e-9) return '0';
  const s=x<0?'−':'';x=Math.abs(x);
  for(let d=1;d<=1000;d++){const n=Math.round(x*d);if(Math.abs(n/d-x)<1e-10) return s+(d===1?n:n+'/'+d)}
  for(let d=1;d<=12;d++){const n=Math.round(x*x*d*d);if(Math.abs(Math.sqrt(n)/d-x)<1e-7){const r=M.sqrtStr(n);return s+(d===1?r:r+'/'+d)}}
  return s+String(Math.round(x*1000)/1000).replace('.',',');
};
M.frPi=function(x){if(Math.abs(x)<1e-9)return '0';const r=x/Math.PI;for(let d=1;d<=200;d++){const n=Math.round(r*d);if(Math.abs(n/d-r)<1e-9){const s=n<0?'−':'',a=Math.abs(n);return s+(a===1?'':a)+'π'+(d===1?'':'/'+d)}}return M.fr(x)};
M.sqrtStr=function(n){let o=1,i=n;for(let k=2;k*k<=i;k++)while(i%(k*k)===0){i/=k*k;o*=k}return i===1?String(o):(o===1?'':o)+'√'+i};
M.parse=function(t){
  t=String(t).trim().replace(/−/g,'-').replace(/,/g,'.').replace(/\s/g,'').replace(/^\+/,'');
  if(!t) return NaN;
  // supporta: 3  -2  1/2  -3/4  √2  2√3  2√3/3  sqrt(5)
  t=t.replace(/sqrt\(?(\d+(?:\.\d+)?)\)?/gi,'√$1').replace(/°$/,'').replace(/pi/gi,'π');
  const m=t.match(/^(-)?(\d*\.?\d*)(?:√(\d*\.?\d+))?(π)?(?:\/(\d*\.?\d+))?$/);
  if(!m||(!m[2]&&!m[3]&&!m[4])) return NaN;
  let v=m[2]===''?1:parseFloat(m[2]);if(m[2]===''&&!m[3]&&!m[4]) return NaN;
  if(m[3]) v*=Math.sqrt(parseFloat(m[3]));if(m[4]) v*=Math.PI;
  if(m[5]){const d=parseFloat(m[5]);if(!d) return NaN;v/=d}
  return m[1]?-v:v;
};
M.P=(p)=>'('+M.fr(p.x)+'; '+M.fr(p.y)+')';
M.same=(a,b,e=1e-6)=>Math.abs(a-b)<e;
M.samePt=(a,b)=>a&&b&&M.same(a.x,b.x)&&M.same(a.y,b.y);
/* termine con segno, per scrivere equazioni: M.lin([[2,'x'],[-3,'y'],[5,'']]) -> "2x − 3y + 5" */
M.lin=function(terms){
  let out='';
  terms.forEach(([v,x])=>{
    if(Math.abs(v)<1e-9) return;
    const neg=v<0,av=Math.abs(v);let num=(x&&M.same(av,1))?'':M.fr(av);if(x&&num.includes('/'))num='('+num+')';
    out+=(out?(neg?' − ':' + '):(neg?'−':''))+num+x;
  });
  return out||'0';
};
M.pv=function(terms,rhs){let out='';terms.forEach(([v,x,name])=>{let t;if(isNaN(v)){t='<span>'+name+'</span>'+x;out+=(out?' + ':'')+t;return}const s=M.lin([[v,x]]);if(s==='0')return;out+=out?(s.startsWith('−')?' − '+s.slice(1):' + '+s):s});return (out||'0')+(rhs===undefined?'':' = '+rhs)};
M.line=(m,q)=>'y = '+M.lin([[m,'x'],[q,'']]);
M.gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a};
M.distract=function(v,fmt,extra){fmt=fmt||M.fr;const good=fmt(v);const S=Math.sqrt;
  let c=(extra||[]).concat([-v,1/v,v*S(3),v/S(3),v*S(2),v/S(2),2*v,v/2,-1/v,v*v,Math.sign(v)*S(Math.abs(v)),v+Math.PI/2,v-Math.PI/2,Math.PI-v,v*3/2,v*2/3]);
  const seen=new Set([good]),out=[];
  for(const x of c){if(!isFinite(x)||Math.abs(x)<1e-12)continue;const t=fmt(x);if(seen.has(t)||/,/.test(t)||!(Math.abs(M.parse(t)-x)<1e-6))continue;seen.add(t);out.push(x)}
  const pick3=out.slice(0,6).sort(()=>Math.random()-.5).slice(0,3);return pick3};
M.needsChoice=(s,includeFractions)=>/[√π]/.test(s)||(includeFractions&&s.includes('/'));
M.dec=x=>{if(!isFinite(x))return '?';const r=Math.round(x*1000)/1000;return (r<0?'−':'')+String(Math.abs(r)).replace('.',',')};
window.M3=M;

/* ---------- gioco ---------- */
window.Mat3Game=function(cfg){
  const st=document.createElement('style');st.textContent=CSS+(cfg.css||'');document.head.appendChild(st);
  const verbs=Object.assign({fire:'🔥 FUOCO!',ok:'🎯 CENTRATO!',miss:'Mancato!',tap:'👆 Tocca il piano nel punto giusto',confirm:'✔ CONFERMA',endOk:'MISSIONE<br>COMPIUTA',endKo:'FINE<br>MISSIONE',unit:'Bersagli',shots:'Colpi'},cfg.verbs||{});
  document.body.innerHTML=`<main class="app">
<div class="tools"><button class="menu" id="home">INIZIO</button><button class="menu" id="audio" role="switch" aria-checked="true">AUDIO ON</button><button class="menu exit" id="exit">ESCI</button></div>
<div class="brand">${cfg.brand||'FERRARIS ARCADE · MATEMATICA III'}</div><h1>${cfg.title}</h1>
<section class="hud"><div>Livello<b id="hLvl">–</b></div><div>Missione<b id="hTgt">–</b></div><div>${verbs.unit}<b id="hHit">0</b></div><div>${verbs.shots}<b id="hShot">0</b></div></section>
<section class="game menu-on" id="game">
<div class="mission"><small id="mTag"></small><strong id="mText"></strong><span class="formula" id="mFormula"></span></div>
<div class="stage"><canvas id="cv"></canvas><div class="boom" id="boom">💥</div></div>
<div class="eq" id="eq"></div><div class="timer" id="timer" hidden><i id="tbar"></i></div><div class="controls" id="controls"></div><div class="choices" id="choices"></div>
<div class="actions"><button class="primary" id="fire"></button><button class="secondary" id="sol" hidden>Mostra soluzione</button><button class="primary" id="next" hidden>AVANTI ▶</button></div>
<div class="msg" id="msg"></div><div class="tip" id="tip" hidden></div>
<div class="overlay" id="start"><div class="card"><h2>${cfg.title}</h2>${cfg.intro}<div class="modes" id="modes"></div></div></div>
<div class="overlay" id="end" hidden><div class="card"><h2 id="endTitle"></h2><div class="stats"><div>${verbs.unit}<b id="eHit"></b></div><div>${verbs.shots}<b id="eShot"></b></div><div>Precisione<b id="eAcc"></b></div></div><p id="endText"></p><div class="actions"><button class="primary" id="again">NUOVA MISSIONE</button></div></div></div>
</section></main>`;
  const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
  const V=cfg.view;let W=0,H=0;const cv=$('#cv'),ctx=cv.getContext('2d');
  const spanX=V.x1-V.x0,spanY=V.y1-V.y0;
  const X=x=>(x-V.x0)/spanX*W,Y=y=>H-(y-V.y0)/spanY*H;
  const IX=px=>V.x0+px/W*spanX,IY=py=>V.y0+(H-py)/H*spanY;
  let queue=[],idx=0,cur=null,hits=0,shots=0,miss=0,solved=false,busy=false,tries=[],sel=null,vals={},sound=true,ac=null,anim=1,flash=null;
  /* --- disegno --- */
  const api={ctx,X,Y,get W(){return W},get H(){return H},V,M,
    seg(x1,y1,x2,y2,col,w,dash){ctx.save();ctx.strokeStyle=col;ctx.lineWidth=w||2;ctx.setLineDash(dash||[]);ctx.beginPath();ctx.moveTo(X(x1),Y(y1));ctx.lineTo(X(x2),Y(y2));ctx.stroke();ctx.restore()},
    line(m,q,col,w,dash,glow){ctx.save();if(glow){ctx.shadowColor=col;ctx.shadowBlur=10}api.seg(V.x0,m*V.x0+q,V.x1,m*V.x1+q,col,w,dash);ctx.restore()},
    vline(x,col,w,dash){api.seg(x,V.y0,x,V.y1,col,w,dash)},
    hline(y,col,w,dash){api.seg(V.x0,y,V.x1,y,col,w,dash)},
    path(pts,col,w,dash,glow){ctx.save();ctx.strokeStyle=col;ctx.lineWidth=w||2;ctx.setLineDash(dash||[]);if(glow){ctx.shadowColor=col;ctx.shadowBlur=12}ctx.beginPath();let on=false;
      pts.forEach(p=>{if(!p||!isFinite(p.y)||!isFinite(p.x)||Math.abs(p.y-V.y0)>spanY*3||Math.abs(p.x-V.x0)>spanX*3){on=false;return}if(!on){ctx.moveTo(X(p.x),Y(p.y));on=true}else ctx.lineTo(X(p.x),Y(p.y))});ctx.stroke();ctx.restore()},
    param(fx,fy,t0,t1,col,w,dash,glow,n){const pts=[];n=n||240;for(let i=0;i<=n;i++){const t=t0+(t1-t0)*i/n;pts.push({x:fx(t),y:fy(t)})}api.path(pts,col,w,dash,glow)},
    fn(f,col,w,dash,glow){const pts=[];let prev=null;for(let i=0;i<=400;i++){const x=V.x0+spanX*i/400,y=f(x);if(prev!==null&&Math.abs(y-prev)>spanY){pts.push(null)}pts.push({x,y});prev=y}api.path(pts,col,w,dash,glow)},
    circle(a,b,r,col,w,dash,glow){if(r>0)api.param(t=>a+r*Math.cos(t),t=>b+r*Math.sin(t),0,2*Math.PI,col,w,dash,glow)},
    ellipse(cx,cy,a,b,col,w,dash,glow){if(a>0&&b>0)api.param(t=>cx+a*Math.cos(t),t=>cy+b*Math.sin(t),0,2*Math.PI,col,w,dash,glow)},
    hyper(cx,cy,a,b,vert,col,w,dash,glow){if(!(a>0&&b>0))return;const T=4;
      [1,-1].forEach(s=>{if(!vert)api.param(t=>cx+s*a*Math.cosh(t),t=>cy+b*Math.sinh(t),-T,T,col,w,dash,glow);else api.param(t=>cx+a*Math.sinh(t),t=>cy+s*b*Math.cosh(t),-T,T,col,w,dash,glow)})},
    dot(p,col,label,r,lcol){ctx.save();ctx.fillStyle=col||'#ffd21c';ctx.shadowColor=ctx.fillStyle;ctx.shadowBlur=10;ctx.beginPath();ctx.arc(X(p.x),Y(p.y),r||5.5,0,7);ctx.fill();ctx.restore();
      if(label){ctx.save();ctx.fillStyle=lcol||'#fff';ctx.font=`bold ${W<500?11:13}px Arial`;const right=X(p.x)>W*.72;ctx.textAlign=right?'right':'left';ctx.fillText(label,X(p.x)+(right?-8:8),Y(p.y)-8);ctx.restore()}},
    text(s,x,y,col,size,align){ctx.save();ctx.fillStyle=col||'#fff';ctx.font=`bold ${size||(W<500?11:13)}px Arial`;ctx.textAlign=align||'left';ctx.fillText(s,X(x),Y(y));ctx.restore()},
    emoji(e,p,size){ctx.save();ctx.font=`${size||(W<500?24:32)}px Arial`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(e,X(p.x),Y(p.y));ctx.restore()},
    cross(p,col){const x=X(p.x),y=Y(p.y),r=W<500?6:8;ctx.save();ctx.strokeStyle=col||'#ff526a';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x-r,y-r);ctx.lineTo(x+r,y+r);ctx.moveTo(x+r,y-r);ctx.lineTo(x-r,y+r);ctx.stroke();ctx.restore()}
  };
  api.target=function(p,label,hit){const x=X(p.x),y=Y(p.y);ctx.save();if(hit){ctx.fillStyle='#5dff9c';ctx.beginPath();ctx.arc(x,y,8,0,7);ctx.fill()}else[[14,'#ff526a'],[9,'#fff'],[5,'#ff526a']].forEach(([r,c])=>{ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()});
    if(label){ctx.fillStyle='#fff';ctx.font=`bold ${W<500?11:13}px Arial`;const right=x>W*.72;ctx.textAlign=right?'right':'left';ctx.fillText(label,x+(right?-17:17),y-10)}ctx.restore()};
  function grid(){
    ctx.fillStyle='#020915';ctx.fillRect(0,0,W,H);if(V.plain){ctx.strokeStyle='#0b2440';ctx.lineWidth=1;for(let x=0;x<W;x+=24){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke()}for(let y=0;y<H;y+=24){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke()}return}
    const st=V.grid||1,lab=V.label||2;
    for(let x=Math.ceil(V.x0/st)*st;x<=V.x1;x+=st){ctx.strokeStyle=Math.abs(x)<1e-9?'#bfe7ff':'#0f2d4a';ctx.lineWidth=Math.abs(x)<1e-9?2:1;ctx.beginPath();ctx.moveTo(X(x),0);ctx.lineTo(X(x),H);ctx.stroke()}
    for(let y=Math.ceil(V.y0/st)*st;y<=V.y1;y+=st){ctx.strokeStyle=Math.abs(y)<1e-9?'#bfe7ff':'#0f2d4a';ctx.lineWidth=Math.abs(y)<1e-9?2:1;ctx.beginPath();ctx.moveTo(0,Y(y));ctx.lineTo(W,Y(y));ctx.stroke()}
    const fs=W<500?9:11;ctx.font=fs+'px Arial';ctx.fillStyle='#5f8fb3';ctx.textAlign='center';
    for(let x=Math.ceil(V.x0/lab)*lab;x<V.x1;x+=lab) if(x) ctx.fillText(x,X(x),Y(0)+fs+3);
    ctx.textAlign='right';for(let y=Math.ceil(V.y0/lab)*lab;y<V.y1;y+=lab) if(y) ctx.fillText(y,X(0)-4,Y(y)+4);
    ctx.fillStyle='#bfe7ff';ctx.textAlign='left';ctx.fillText('x',W-11,Y(0)-6);ctx.fillText('y',X(0)+6,12);
  }
  function draw(){
    if(!W) return;grid();if(!cur) return;
    const s={vals,solved,sel,tries,anim,flash,t:performance.now()/1000};
    if(cur.drawBack) cur.drawBack(api,s);
    tries.forEach((t,i)=>{const last=i===tries.length-1;if(cur.drawTry){if(last&&anim<1){ctx.save();ctx.beginPath();ctx.rect(0,0,W*anim,H);ctx.clip();cur.drawTry(api,t,true,s);ctx.restore()}else cur.drawTry(api,t,last,s)}});
    if(cur.mode==='tap') tries.forEach(t=>t.pt&&!M.samePt(t.pt,cur.ans)&&api.cross(t.pt));
    if(cur.draw) cur.draw(api,s);
    if(solved&&cur.drawSol) cur.drawSol(api,s);
    if(sel&&!solved){const x=X(sel.x),y=Y(sel.y);ctx.save();ctx.strokeStyle='#ffd21c';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,11,0,7);ctx.moveTo(x-17,y);ctx.lineTo(x+17,y);ctx.moveTo(x,y-17);ctx.lineTo(x,y+17);ctx.stroke();ctx.restore()}
  }
  function resize(){const r=cv.parentElement.getBoundingClientRect();let w=r.width,h=Math.round(w*spanY/spanX);const maxH=Math.max(300,Math.min(560,innerHeight*0.62));if(h>maxH){h=Math.round(maxH);w=Math.round(h*spanX/spanY)}W=w;H=h;const d=devicePixelRatio||1;cv.width=W*d;cv.height=H*d;cv.style.width=W+'px';cv.style.height=H+'px';cv.style.margin='0 auto';ctx.setTransform(d,0,0,d,0,0);draw()}
  /* --- audio --- */
  function audio(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume()}catch(e){}}
  function tone(f,d,type,vol,slide){if(!sound||!ac)return;try{const o=ac.createOscillator(),g=ac.createGain();o.type=type||'sine';o.frequency.value=f;if(slide)o.frequency.exponentialRampToValueAtTime(slide,ac.currentTime+d);g.gain.value=vol||.15;g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch(e){}}
  const sfx={fire(){tone(cfg.fireHz||420,.3,'sawtooth',.13,90)},hit(){[523,659,784,1046].forEach((f,i)=>setTimeout(()=>tone(f,.24,'triangle',.17),i*85))},miss(){tone(210,.4,'square',.08,100)},tick(){tone(700,.05,'triangle',.07)}};
  /* --- controlli --- */
  function preview(){if(!cur)return;if(cur.preview){$('#eq').innerHTML=cur.preview(vals)}else $('#eq').innerHTML=''}
  function build(){
    const box=$('#controls');box.innerHTML='';$('#choices').innerHTML='';vals={};sel=null;
    cv.classList.toggle('tap',cur.mode==='tap');
    if(cur.mode==='fields'){
      cur.fields.forEach((f,i)=>{
        const fmt0=f.fmt||M.fr;
        if(cur.sol&&isFinite(cur.sol[f.k])&&M.needsChoice(fmt0(cur.sol[f.k]),cfg.fractionChoice)&&!f.noChips){
          const d=document.createElement('div');d.className='coef';vals[f.k]=NaN;
          if(!f.opts){const alt=M.distract(cur.sol[f.k],fmt0,f.distract);f.opts=[cur.sol[f.k],...alt].sort(()=>Math.random()-.5)}
          d.innerHTML=`<label>${f.label}</label><div class="chips"></div>`;
          f.opts.forEach(x=>{const b=document.createElement('button');b.textContent=fmt0(x);b.dataset.v=x;b.onclick=()=>{if(busy||solved)return;d.querySelectorAll('button').forEach(q=>q.classList.remove('on'));b.classList.add('on');vals[f.k]=x;preview()};d.querySelector('.chips').appendChild(b)});
          box.appendChild(d);return;
        }
        const d=document.createElement('div');d.className='coef';
        d.innerHTML=`<label>${f.label}</label><div class="row"><button aria-label="diminuisci">−</button><input autocomplete="off" placeholder="?" aria-label="${f.label.replace(/<[^>]+>/g,'')}"><button aria-label="aumenta">+</button></div>`;
        const [mi,pl]=d.querySelectorAll('button'),inp=d.querySelector('input');const step=f.step||1;vals[f.k]=NaN;
        const fmt=f.fmt||M.fr;const set=v=>{vals[f.k]=Math.round(v*1e9)/1e9;inp.value=fmt(vals[f.k]);preview()};
        const base=()=>isNaN(vals[f.k])?(f.start||0):vals[f.k];
        mi.onclick=()=>{if(!busy&&!solved)set(base()-step)};pl.onclick=()=>{if(!busy&&!solved)set(base()+step)};
        inp.oninput=()=>{vals[f.k]=M.parse(inp.value);preview()};
        inp.onblur=()=>{const v=M.parse(inp.value);vals[f.k]=v;inp.value=isNaN(v)?'':fmt(v);preview()};
        inp.onkeydown=e=>{if(e.key==='Enter'){inp.blur();fire()}};
        box.appendChild(d);
      });
      $('#fire').hidden=false;$('#fire').disabled=false;$('#fire').textContent=cur.fireLabel||verbs.fire;
    } else if(cur.mode==='tap'){
      $('#fire').hidden=false;$('#fire').disabled=true;$('#fire').textContent=cur.fireLabel||verbs.confirm;
    } else {
      cur.choices.forEach((c,i)=>{const b=document.createElement('button');b.innerHTML=c;b.onclick=()=>{if(solved||busy||b.classList.contains('wrong'))return;vals={choice:i,btn:b};fire()};$('#choices').appendChild(b)});
      $('#fire').hidden=true;
    }
    preview();
  }
  cv.addEventListener('pointerdown',e=>{
    if(!cur||solved||busy||cur.mode!=='tap') return;
    const r=cv.getBoundingClientRect(),sn=cur.snap||V.snap||1;
    const ux=IX(e.clientX-r.left),uy=IY(e.clientY-r.top);
    if(cur.snapFn){sel=cur.snapFn(ux,uy)}else{let x=Math.round(ux/sn)*sn,y=Math.round(uy/sn)*sn;sel={x:Math.round(x*1e6)/1e6,y:Math.round(y*1e6)/1e6}}vals={pt:sel};
    $('#eq').innerHTML=(cur.tapLabel||'Hai scelto')+' <span>'+(cur.selLabel?cur.selLabel(sel):M.P(sel))+'</span>';$('#fire').disabled=false;audio();sfx.tick();draw();
  });
  /* --- partita --- */
  function hud(){$('#hLvl').textContent=cur?cur.lvl:'–';$('#hTgt').textContent=queue.length?(idx+1)+'/'+queue.length:'–';$('#hHit').textContent=hits;$('#hShot').textContent=shots}
  function menu(on){$('#game').classList.toggle('menu-on',on);if(!on)setTimeout(resize,0)}
  function begin(m){hits=0;shots=0;idx=0;
    if(m==='camp'){queue=[];cfg.levels.forEach((l,i)=>{for(let k=0;k<(cfg.campaignEach||2);k++)queue.push(i+1)})}
    else queue=Array(cfg.perLevel||6).fill(+m);
    $('#start').hidden=true;$('#end').hidden=true;menu(false);load()}
  function gen(l){for(let i=0;i<2000;i++){const r=cfg.levels[l-1].gen(M);if(r){r.lvl=l;return r}}throw new Error('gen '+l)}
  let tmr=null,tEnd=0;
  function stopT(){clearInterval(tmr);tmr=null}
  function startT(){stopT();const T=cfg.timer;if(!T||cur.mode!=='choice'){$('#timer').hidden=true;return}$('#timer').hidden=false;tEnd=performance.now()+T*1000;
    tmr=setInterval(()=>{const left=Math.max(0,tEnd-performance.now());$('#tbar').style.transform='scaleX('+(left/(T*1000))+')';if(left<=0){stopT();if(!solved){shots++;miss++;hud();sfx.miss();showSol();$('#msg').innerHTML='⏰ Tempo scaduto!';$('#msg').className='msg ko'}}},50)}
  function load(){
    stopT();cur=gen(queue[idx]);tries=[];miss=0;solved=false;busy=false;anim=1;flash=null;
    const L=cfg.levels[cur.lvl-1];$('#mTag').textContent='LIVELLO '+cur.lvl+' · '+L.name;
    $('#mText').innerHTML=cur.text;$('#mFormula').innerHTML=cur.formula?'📘 '+cur.formula:'';$('#mFormula').hidden=!cur.formula;
    $('#msg').textContent='';$('#msg').className='msg';$('#tip').hidden=true;$('#next').hidden=true;$('#sol').hidden=true;
    build();if(cur.mode==='tap')$('#eq').innerHTML=verbs.tap;hud();draw();startT();
  }
  function check(){
    if(cur.check) return cur.check(vals);
    if(cur.mode==='tap') return {ok:M.samePt(vals.pt,cur.ans)};
    if(cur.mode==='choice') return {ok:vals.choice===cur.ans};
    return {ok:cur.fields.every(f=>M.same(vals[f.k],cur.sol[f.k]))};
  }
  function boomAt(p,e){if(!p)return;const b=$('#boom');b.textContent=e||cfg.boom||'💥';b.style.left=(X(p.x)+cv.offsetLeft)+'px';b.style.top=Y(p.y)+'px';b.classList.remove('on');void b.offsetWidth;b.classList.add('on')}
  function fire(){
    if(busy||solved||!cur) return;
    if(cur.mode==='fields'){for(const f of cur.fields){if(isNaN(vals[f.k])){$('#msg').innerHTML=(document.querySelector('.coef .chips')?'Scegli o inserisci un valore per ':'Inserisci un valore per ')+f.label+'.';$('#msg').className='msg ko';return}}}
    if(cur.mode==='tap'&&!vals.pt) return;
    audio();shots++;hud();sfx.fire();busy=true;
    const res=check();const t=Object.assign({},vals);delete t.btn;tries.push(t);
    const dur=cur.mode==='fields'&&cur.drawTry?900:250,t0=performance.now(),me=cur;
    const step=now=>{if(cur!==me){busy=false;anim=1;return}anim=Math.min(1,(performance.now()-t0)/dur);draw();if(anim<1)requestAnimationFrame(step);else done(res)};requestAnimationFrame(step);
  }
  function done(res){
    busy=false;if(!cur)return;
    if(res.ok){
      stopT();solved=true;hits++;if(cur.mode==='choice'&&vals.btn)vals.btn.classList.add('right');
      if(cur.clearTriesOnWin!==false&&cur.mode!=='tap') tries=[];sel=null;draw();sfx.hit();
      const p=cur.boomAt?cur.boomAt(vals):(cur.mode==='tap'?cur.ans:null);if(p)[].concat(p).forEach((q,i)=>setTimeout(()=>boomAt(q,cur.boom),i*160));
      $('#msg').innerHTML=(cur.okMsg?cur.okMsg(vals):verbs.ok);$('#msg').className='msg ok';
      $('#tip').hidden=!cur.after;if(cur.after)$('#tip').innerHTML='📘 '+cur.after;roundEnd();hud();
    } else {
      miss++;if(cur.mode==='choice'&&vals.btn)vals.btn.classList.add('wrong');$$('.chips button.on').forEach(b=>{if(cur.sol){const f=cur.fields.find(f=>Math.abs(+b.dataset.v-vals[f.k])<1e-12&&!(Math.abs(vals[f.k]-cur.sol[f.k])<1e-6));if(f)b.classList.add('wrong')}});
      if(cur.mode==='tap'){sel=null;$('#fire').disabled=true;$('#eq').innerHTML='👆 Prova un altro punto'}
      draw();sfx.miss();$('#game').classList.remove('shake');void $('#game').offsetWidth;$('#game').classList.add('shake');
      $('#msg').innerHTML=verbs.miss+' '+(res.why||'');$('#msg').className='msg ko';
      $('#tip').innerHTML='💡 '+cur.hint;$('#tip').hidden=false;
      if(miss>=2||(cur.mode==='choice'&&miss>=1&&cur.choices.length<=3)) $('#sol').hidden=false;
    }
  }
  function roundEnd(){$('#fire').hidden=true;$('#sol').hidden=true;$('#next').hidden=false;$('#next').textContent=idx+1<queue.length?'AVANTI ▶':'RISULTATI ▶'}
  function showSol(){
    if(!cur)return;stopT();solved=true;sel=null;tries=[];
    if(cur.mode==='fields'){cur.fields.forEach(f=>vals[f.k]=cur.sol[f.k]);$$('.coef').forEach((box,i)=>{const f=cur.fields[i],inp=box.querySelector('input');if(inp)inp.value=(f.fmt||M.fr)(cur.sol[f.k]);box.querySelectorAll('.chips button').forEach(b=>b.classList.toggle('on',Math.abs(+b.dataset.v-cur.sol[f.k])<1e-9))});preview()}
    if(cur.mode==='choice'){$$('#choices button')[cur.ans].classList.add('right')}
    if(cur.mode==='tap'){$('#eq').innerHTML='Il punto giusto era <span>'+(cur.selLabel?cur.selLabel(cur.ans):M.P(cur.ans))+'</span>'}
    draw();$('#tip').innerHTML='💡 <b>Soluzione</b><ol>'+cur.steps.map(s=>'<li>'+s+'</li>').join('')+'</ol>';$('#tip').hidden=false;$('#msg').textContent='';roundEnd();
  }
  function next(){idx++;if(idx<queue.length)load();else finish()}
  function finish(){
    $('#eHit').textContent=hits+'/'+queue.length;$('#eShot').textContent=shots;const acc=shots?Math.round(hits/shots*100):0;$('#eAcc').textContent=acc+'%';
    const all=hits===queue.length;$('#endTitle').innerHTML=all?verbs.endOk:verbs.endKo;
    $('#endText').textContent=all?(acc>=80?cfg.endBest:cfg.endGood):cfg.endRetry;$('#end').hidden=false;menu(true);scrollTo(0,0);
  }
  function home(){stopT();menu(true);cur=null;queue=[];$('#end').hidden=true;$('#start').hidden=false;hud()}
  $('#modes').innerHTML=`<button class="camp" data-mode="camp"><b>★</b><span>CAMPAGNA COMPLETA<em>${cfg.levels.length*(cfg.campaignEach||2)} missioni, tutti i livelli</em></span></button>`+cfg.levels.map((l,i)=>`<button data-mode="${i+1}"><b>${i+1}</b><span>${l.name}<em>${l.desc}</em></span></button>`).join('');
  $$('[data-mode]').forEach(b=>b.onclick=()=>{audio();begin(b.dataset.mode)});
  $('#fire').onclick=fire;$('#next').onclick=next;$('#sol').onclick=showSol;$('#again').onclick=home;$('#home').onclick=home;
  $('#audio').onclick=()=>{sound=!sound;$('#audio').textContent=sound?'AUDIO ON':'AUDIO OFF';$('#audio').setAttribute('aria-checked',sound);if(sound)audio()};
  $('#exit').onclick=()=>{if(window.opener&&!window.opener.closed){window.close();return}if(document.referrer&&document.referrer!==location.href){location.href=document.referrer;return}if(history.length>1){history.back();return}home()};
  if(cfg.animate){const loop=()=>{if(cur&&!busy&&!document.hidden&&!$('#game').classList.contains('menu-on'))draw();requestAnimationFrame(loop)};requestAnimationFrame(loop)}
  addEventListener('resize',resize);resize();hud();
  window.__m3={get cur(){return cur},begin,fire,next,showSol,get vals(){return vals}};
};
})();
