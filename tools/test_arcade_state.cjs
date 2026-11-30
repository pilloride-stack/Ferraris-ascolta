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
    set innerHTML(s){this.markup=s;this.children=[...s.matchAll(/<button[^>]*data-(v|answer)="([^"]*)"[^>]*>/g)].map(m=>{const e=new Element();e.dataset[m[1]]=m[2].replaceAll('&quot;','"');return e;});}
    get innerHTML(){return this.markup||'';}
    getBoundingClientRect(){return {left:0,top:0,width:900,height:600};}
    getContext(){return new Proxy({}, {get:()=>()=>{}});}
    setAttribute(){}
  }
  const el=s=>{if(!nodes.has(s))nodes.set(s,new Element());return nodes.get(s);};
  el('#start').hidden=false;el('#categories').hidden=true;el('#missions').hidden=true;el('#modal').hidden=true;
  const document={hidden:false,querySelector:el,querySelectorAll:s=>s==='.choice'?(el('#answers').children.length?el('#answers').children:el('#choices').children):s==='.platform'?el('#platforms').children:[],addEventListener:(k,f)=>listeners[k]=f};
  const seededMath=Object.create(Math);let seed=720072;
  seededMath.random=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
  const context={document,Math:seededMath,devicePixelRatio:1,innerWidth:900,ResizeObserver:class{observe(){}},
    requestAnimationFrame:fn=>{rafs.set(++id,fn);return id;},cancelAnimationFrame:i=>rafs.delete(i),
    setTimeout:(fn,delay)=>{timers.set(++id,{fn,delay});return id;},clearTimeout:i=>timers.delete(i),
    performance:{now:()=>clock},localStorage:{getItem:()=>null,setItem(){}},window:{},
    addEventListener:(k,f)=>listeners[k]=f,setInterval:()=>++id,clearInterval:()=>{}};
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
const jumper=setup('word-jumper.html','begin,next,home,setClass:v=>cls=v,state:()=>({deck,index})');
for (const level of [1,2]) {
  jumper.api.setClass(level);
  for(let round=0;round<100;round++) {
    jumper.api.begin('ALL');
    const options=jumper.el('#platforms').children.map(b=>b.dataset.answer);
    assert.equal(options.length,3);
    assert.equal(new Set(options).size,3);
    assert(options.includes(jumper.api.state().deck[0][1]));
    const expected=jumper.api.state().deck[0][1];
    if(['reliable','trustworthy'].includes(expected)) {
      assert(!(options.includes('reliable')&&options.includes('trustworthy')));
    }
  }
}
jumper.api.home();assert.equal(jumper.el('#platforms').children.length,0);
const verbs=setup('verb-invaders.html','selectClass,start,state:()=>({q,inv,deck})');
for(const level of [1,2]) {
  verbs.api.selectClass(level);
  for(const sector of ['past','participle','reverse','full']) {
    for(let round=0;round<50;round++) {
      verbs.api.start(sector);
      const {q,inv,deck}=verbs.api.state();
      assert.equal(deck.length,12);
      assert.equal(new Set(inv.map(a=>a.word)).size,3);
      assert.equal(inv.filter(a=>a.correct).length,1);
      assert(inv.some(a=>a.word===q[1]));
    }
  }
}
console.log('PASS: pause/resume and timeout; 200 Word Jumper option sets without duplicates or conflicting synonyms; 400 Verb Invaders formations with exactly one correct target.');
