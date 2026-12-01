const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const dir = path.join(__dirname, '../arcade/espanol-1-2');
function setup(filename) {
  const nodes = new Map(), timers = new Map(), listeners = {}; let id=0;
  class Element {
    constructor(){this.hidden=false;this.children=[];this.textContent='';this.dataset={};this.style={};this.clientWidth=900;this.offsetWidth=900;this.classList={add(){},remove(){},toggle(){}};}
    set innerHTML(s){this.markup=s;this.children=[...s.matchAll(/<button[^>]*data-(answer|cat)="([^"]*)"[^>]*>/g)].map(m=>{const e=new Element();e.dataset[m[1]]=m[2].replaceAll('&quot;','"');return e;});}
    get innerHTML(){return this.markup||'';}
    getBoundingClientRect(){return {left:0,top:0,width:900,height:600};}
    setAttribute(){}
  }
  const el=s=>{if(!nodes.has(s))nodes.set(s,new Element());return nodes.get(s);};
  const document={hidden:false,querySelector:el,querySelectorAll:s=>s==='.platform'?el('#platforms').children:[],addEventListener:(k,f)=>listeners[k]=f};
  const seededMath=Object.create(Math);let seed=720072;seededMath.random=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
  const context={document,Math:seededMath,innerWidth:900,ResizeObserver:class{observe(){}},setTimeout:(fn,delay)=>{timers.set(++id,{fn,delay});return id;},clearTimeout:i=>timers.delete(i),localStorage:{getItem:()=>null,setItem(){}},window:{},addEventListener:(k,f)=>listeners[k]=f,setInterval:()=>++id,clearInterval:()=>{}};
  const raw=fs.readFileSync(path.join(dir,filename),'utf8');
  let code=raw.slice(raw.indexOf('<script>')+8,raw.indexOf('</script>'));
  const last=code.lastIndexOf('})();');
  code=code.slice(0,last)+`globalThis.api={begin,next,home,setClass:v=>cls=v,state:()=>({deck,index,data,cls,cat})};`+code.slice(last);
  vm.runInNewContext(code,context);
  return {api:context.api,el,timers};
}
const game=setup('salto-de-palabras.html');
for (const level of [1,2]) {
  game.api.setClass(level);
  for (const category of Object.keys(game.api.state().data[level])) {
    game.api.begin(category);
    const state=game.api.state();
    assert.equal(state.deck.length,10,'each session keeps the approved 10-round length');
    assert.equal(new Set(state.deck.map(x=>x[0])).size,10,'no prompt repeats within a round');
    const options=game.el('#platforms').children.map(b=>b.dataset.answer);
    assert.equal(options.length,3);
    assert.equal(new Set(options).size,3,'portal options are unique');
    assert(options.includes(state.deck[0][1]),'the correct Italian translation is present');
    game.api.home();
  }
}
console.log('PASS Spanish gameplay: all classes/categories, 10 unique prompts, three distinct options, correct answer present');