const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const assert = require('node:assert/strict');
const dir = path.join(__dirname, '../arcade/inglese-1-2');
function setup(filename, exports) {
  const nodes = new Map(), timers = new Map(), rafs = new Map(), listeners = {};
  let id=0, clock=0;
  class Element {
    constructor(){this.hidden=false;this.children=[];this.textContent='';this.dataset={};this.style={};this.clientWidth=900;this.clientHeight=600;this.offsetWidth=900;this.classList={add(){},remove(){},toggle(){}};}
    set innerHTML(s){this.markup=s;this.children=[...s.matchAll(/<button[^>]*data-v="([^"]*)"[^>]*>/g)].map(m=>{const e=new Element();e.dataset.v=m[1].replaceAll('&quot;','"');return e;});}
    get innerHTML(){return this.markup||'';}
    getBoundingClientRect(){return {left:0,top:0,width:900,height:600};}
    getContext(){return new Proxy({}, {get:()=>()=>{}});}
    setAttribute(){}
  }
  const el=s=>{if(!nodes.has(s))nodes.set(s,new Element());return nodes.get(s);};
  el('#start').hidden=false;el('#categories').hidden=true;el('#missions').hidden=true;el('#modal').hidden=true;
  const document={hidden:false,querySelector:el,querySelectorAll:s=>s==='.choice'?(el('#answers').children.length?el('#answers').children:el('#choices').children):[],addEventListener:(k,f)=>listeners[k]=f};
  const context={document,Math,devicePixelRatio:1,ResizeObserver:class{observe(){}},
    requestAnimationFrame:fn=>{rafs.set(++id,fn);return id;},cancelAnimationFrame:i=>rafs.delete(i),
    setTimeout:(fn,delay)=>{timers.set(++id,{fn,delay});return id;},clearTimeout:i=>timers.delete(i),
    performance:{now:()=>clock},localStorage:{getItem:()=>null,setItem(){}},window:{}};
  const raw=fs.readFileSync(path.join(dir,filename),'utf8');
  let code=filename.endsWith('.html')?raw.match(/<script>([\s\S]*?)<\/script>/)[1]:raw;
  const last=code.lastIndexOf('})();');
  code=code.slice(0,last)+`globalThis.api={${exports}};`+code.slice(last);
  vm.runInNewContext(code,context);
  return {api:context.api,el,timers,listeners,document,setClock:t=>clock=t};
}
const attack=setup('word-attack-categories.js','selectClass,start,answer,pause,tick,state:()=>({n,deck,score,lives,locked,reviewing,deadline})');
attack.api.selectClass(1);attack.api.start('presentSimple');
const aq=attack.api.state().deck[0];
attack.api.answer(aq.correct,attack.el('#answers').children.find(b=>b.dataset.v===aq.correct));
assert.equal(attack.timers.size,1);assert([...attack.timers.values()][0].delay>=9000);
attack.api.pause();assert.equal(attack.timers.size,0,'Pause must stop feedback advancement');
attack.el('#resume').onclick();assert(attack.api.state().locked,'Resume must preserve review lock');
assert.equal(attack.timers.size,1);
let task=[...attack.timers.values()][0];attack.timers.clear();task.fn();
assert.equal(attack.api.state().n,1);
attack.setClock(attack.api.state().deadline+1);attack.api.tick();
assert(attack.el('#feedback').textContent.includes('Correct:'));
assert.equal(attack.api.state().lives,2);
const london=setup('survive-in-london.html','selectClass,start,answer,pause,state:()=>({n,deck,score,locked,reviewing})');
london.api.selectClass(1);london.api.start('shopping');
const lq=london.api.state().deck[0];
london.api.answer(lq[3],london.el('#choices').children.find(b=>b.dataset.v===lq[3]));
assert.equal(london.timers.size,1);
london.api.pause();assert.equal(london.timers.size,0);
london.el('#resume').onclick();assert(london.api.state().locked);
task=[...london.timers.values()][0];london.timers.clear();task.fn();
assert.equal(london.api.state().n,1);
console.log('PASS: Word Attack and Survive in London preserve review state on pause/resume; timeout reveals the correction; progression resumes once.');
