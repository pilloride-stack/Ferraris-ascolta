const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.join(__dirname,'../arcade/scienze-umane');let count=0;
const decode=s=>s.replace(/&#39;/g,"'").replace(/&quot;/g,'"').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&');
class E{
 constructor(tag='div',attrs=''){this.tag=tag;this.children=[];this.events={};this.style={};this.hidden=false;this.disabled=false;this.dataset={};this.className='';this.textContent='';this._html='';
 for(const a of attrs.matchAll(/([\w-]+)="([^"]*)"/g)){const[k,v]=[a[1],decode(a[2])];if(k==='class')this.className=v;else if(k.startsWith('data-'))this.dataset[k.slice(5)]=v;else this[k]=v}
 this.classList={add:(...a)=>{this.className=[...new Set([...this.className.split(' '),...a])].join(' ')},remove:(...a)=>{this.className=this.className.split(' ').filter(x=>!a.includes(x)).join(' ')},contains:a=>this.className.split(' ').includes(a),toggle:a=>{this.classList.contains(a)?this.classList.remove(a):this.classList.add(a)}};}
 set innerHTML(s){this._html=s;this.children=[];for(const m of s.matchAll(/<(button|b)\b([^>]*)>([\s\S]*?)<\/\1>/g)){const e=new E(m[1],m[2]);e.innerHTML=m[3];e.textContent=decode(m[3].replace(/<[^>]*>/g,''));this.children.push(e)}}
 get innerHTML(){return this._html}
 addEventListener(t,f){(this.events[t]??=[]).push(f)}
 querySelectorAll(s){return this.children.flatMap(e=>[e,...e.querySelectorAll('*')]).filter(e=>matches(e,s))}
 querySelector(s){return this.querySelectorAll(s)[0]||null}
 closest(s){return matches(this,s)?this:null}
 setAttribute(k,v){this[k]=v}focus(){}scrollIntoView(){}insertAdjacentHTML(_,s){this._html+=s}
}
function matches(e,s){if(s==='*')return true;if(s==='button'||s==='b')return e.tag===s;const cls=s.match(/^\.([\w-]+)/);if(cls&&!e.classList.contains(cls[1]))return false;for(const m of s.matchAll(/\[data-([\w]+)="([^"]*)"\]/g))if(e.dataset[m[1]]!==m[2])return false;return !!cls;}
function game(cls,name){const html=fs.readFileSync(path.join(root,cls,name+'.html'),'utf8');let code=html.match(/<script>([\s\S]*?)<\/script>/)[1];new vm.Script(code);
 const a=code.indexOf('const MUS='),b=code.indexOf('\nconst $=',a);code=code.slice(0,a)+'const MUS=new Proxy({},{get:()=>()=>{}});'+code.slice(b);
 const nodes=new Map(),el=id=>{if(!nodes.has(id))nodes.set(id,new E());return nodes.get(id)};
 const doc={hidden:false,events:{},getElementById:el,querySelector:s=>[...nodes.values()].flatMap(e=>e.querySelectorAll(s))[0]||el(s),querySelectorAll:s=>[...nodes.values()].flatMap(e=>e.querySelectorAll(s)),addEventListener(t,f){(this.events[t]??=[]).push(f)}};
 let now=0,id=0;const frames=new Map(),tasks=[];
 const ctx={document:doc,window:{scrollTo(){}},Math,performance:{now:()=>now},requestAnimationFrame:f=>{frames.set(++id,f);return id},cancelAnimationFrame:i=>frames.delete(i),setTimeout:f=>tasks.push(f),matchMedia:()=>({matches:false}),localStorage:{getItem:()=>null,setItem(){}}};
 const api=name==='viaggiatore-nel-tempo'?`get:()=>({cur,line,n,score,lives,res,busy}),place,right,next,finish,set:(x)=>{if(x.n!==undefined)n=x.n;if(x.lives!==undefined)lives=x.lives;if(x.cur)cur=x.cur;if(x.line)line=x.line;}`:name==='causa-ed-effetto'?`get:()=>({cur,r,score,lives,done,errsRound,perfect,busy}),pickCause,pickEffect,endRound,finish`:
 name==='chi-vuol-essere-promosso'?`get:()=>({deck,step,shown,opts,log,locked}),choose:v=>{sel=v;confirm()},turn,finish`:
 `get:()=>({cur,r,q,score,lives,errsRound,perfect,log,busy,t0,pausedAt,failed}),answer,finish,ask,round`;
 const end=code.lastIndexOf('start();');code=code.slice(0,end)+`globalThis.test={data:DATA,start,${api}};`+code.slice(end);vm.runInNewContext(code,ctx,{timeout:2000});
 const click=(id,target=el(id))=>{for(const f of el(id).events.click||[])f({target})};
 return {api:ctx.test,el,doc,click,flush:()=>{while(tasks.length)tasks.shift()()},advance(ms){now+=ms;const c=[...frames.values()];frames.clear();c.forEach(f=>f(now))},visibility(hidden){doc.hidden=hidden;(doc.events.visibilitychange||[]).forEach(f=>f())}};
}
const check=(ok,msg)=>{assert(ok,msg);count++};
for(const cls of ['cli','clii','cliii','cliv']){
 for(const name of fs.readdirSync(path.join(root,cls)).filter(x=>x.endsWith('.html')&&x!=='index.html').map(x=>x.slice(0,-5))){
  const g=game(cls,name),{api,el,click}=g;
  check(api.data.length>0,cls+' '+name+' data');
  if(name==='vero-o-falso'||name==='in-quale-disciplina'||name==='chi-ha-detto'){
   const isVF=name==='vero-o-falso';
   for(let i=0;i<40;i++){
    const st=api.get(),cur=st.cur;check(!!(isVF?cur.t:cur.q),'question exists');
    if(!isVF){check(new Set([cur.a,...cur.d]).size>=4,'unique options');check(el('pos').children.length===4,'four rendered options')}
    if(i===4&&isVF){const before=cur;click('lSkip');check(api.get().cur!==before,'skip works at final question');}
    if(i===0&&!isVF){click('lSkip');check(el('pos').children.filter(b=>!b.disabled).length===2,'50:50 retains two choices');}
    api.answer(isVF?api.get().cur.v:cur.a);check(!!el('corr').innerHTML&&!el('corr').innerHTML.includes('undefined'),'explanation');click('act',{id:i===39?'fin':'nx'});
   }
   check(el('endP').textContent.includes('40 risposte giuste su 40'),'full correct game');check(api.get().perfect.length===8,'perfect rounds');
   // Last-question skip is available in every round, and every skip position has enough reserve.
   if(isVF)for(let round=0;round<8;round++)for(let slot=0;slot<5;slot++){
    const h=game(cls,name);for(let i=0;i<round*5+slot;i++){h.api.answer(h.api.get().cur.v);h.click('act',{id:'nx'})}
    h.click('lSkip');const seen=new Set();for(let i=slot;i<5;i++){const c=h.api.get().cur;check(!seen.has(c),'no answered repeat after skip');seen.add(c);h.api.answer(c.v);if(i<4)h.click('act',{id:'nx'})}
   }
   // Protected wrong answer remains wrong and invalidates perfect round.
   api.start();click('lSave');api.answer(isVF?!api.get().cur.v:'invalid');check(api.get().lives===3&&api.get().errsRound===1&&!api.get().log[0].ok,'shield protects life only');
   for(let i=1;i<5;i++){click('act',{id:'nx'});api.answer(isVF?api.get().cur.v:api.get().cur.a)}check(api.get().perfect.length===0,'shield error prevents perfect bonus');
   // A fourth error on the final question must not claim completion.
   api.start();for(let i=0;i<40;i++){api.answer([0,1,2,39].includes(i)?(isVF?!api.get().cur.v:'invalid'):(isVF?api.get().cur.v:api.get().cur.a));click('act',{id:i===39?'fin':'nx'})}
   check(!el('endP').textContent.includes('Hai completato'),'final failed game');
   // Background time is excluded without resetting elapsed foreground time.
   api.start();g.advance(3000);g.visibility(true);g.advance(90000);check(!api.get().busy,'hidden does not expire');g.visibility(false);g.advance(1000);check(!api.get().busy&&api.get().t0===90000,'elapsed time preserved');g.advance(30000);check(api.get().busy&&!api.get().log[0].ok,'foreground timeout recorded');
  }else if(name==='causa-ed-effetto'){
   for(let r=0;r<8;r++){check(el('L').children.length===4&&el('R').children.length===4,'both columns populated');for(let k=0;k<4;k++){api.pickCause(el('L').children[k]);api.pickEffect(el('R').children.find(b=>+b.dataset.k===k))}click('act',{id:'nx'})}
   check(api.get().perfect.length===8&&el('endP').textContent.includes('completato'),'all cause rounds');check(!el('rev').innerHTML.includes('undefined'),'cause review explanations');
   api.start();click('lSave');api.pickCause(el('L').children[0]);api.pickEffect(el('R').children.find(b=>+b.dataset.k===1));check(api.get().lives===3&&api.get().errsRound===1,'cause protected error');
   for(let k=0;k<4;k++){api.pickCause(el('L').children[k]);api.pickEffect(el('R').children.find(b=>+b.dataset.k===k))}check(api.get().perfect.length===0,'no false perfect cause');api.start();click('lHint');check(api.get().done===1&&api.get().score===0,'hint no score');
  }else if(name==='viaggiatore-nel-tempo'){
   check(api.data.every(x=>x[2]&&x[2].length>35),'all chronology explanations');
   for(let n=0;n<15;n++){const st=api.get();let i=st.line.findIndex(e=>e.y>=st.cur.y);if(i<0)i=st.line.length;check(api.right(i),'chronology accepts valid slot');api.place(i);click('act',{id:'nx'})}
   check(el('endP').textContent.includes('15 carte giuste su 15'),'full chronology');check(!el('tl').innerHTML.includes('undefined'),'chronology explanations rendered');
   api.start();api.set({line:[{y:1959,t:'A',w:'A'}],cur:{y:1959,t:'B',w:'B'}});check(api.right(0)&&api.right(1),'equal date accepted either side');
   api.start();api.set({line:[{y:1900,t:'A',w:'A'}],cur:{y:2000,t:'B',w:'B'}});click('lSave');api.place(0);check(api.get().res[0]===false&&api.get().lives===3,'chronology shield accurate');
   api.start();api.set({n:14,lives:0,line:[{y:1900,t:'A',w:'A'}],cur:{y:2000,t:'B',w:'B'}});api.place(0);click('act',{id:'nx'});check(el('endP').textContent.includes('si è fermata'),'chronology final failure');
  }else{
   check(api.data.every(x=>new Set(x.indizi).size===4),'distinct four clues');check(new Set(api.get().deck.map(x=>x.nome)).size===10,'ten distinct people');
   click('lInd');check(api.get().shown===4&&el('clues').innerHTML.includes(api.get().deck[0].indizi[3]),'additional clues useful');click('l50');check(el('opts').children.filter(b=>!b.classList.contains('gone')).length===2,'character 50:50');
   for(let i=0;i<10;i++){api.choose(api.get().deck[i].nome);g.flush();click('act',{id:'nx'})}check(el('endP').textContent.includes('Hai vinto'),'complete character game');
  }
  for(const e of [el('txt'),el('corr'),el('rev'),el('tl')])check(!String(e.innerHTML).includes('undefined'),'no undefined');
 }
}
console.log(JSON.stringify({checks:count,result:'PASS',games:20}));
