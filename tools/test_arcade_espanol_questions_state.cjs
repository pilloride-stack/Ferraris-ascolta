const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const dir=path.join(__dirname,'../arcade/espanol-1-2');
function setup(){
 const nodes=new Map(),timers=new Map(),rafs=new Map(),listeners={};let id=0,clock=0;
 class Element{constructor(){this.hidden=false;this.children=[];this.textContent='';this.dataset={};this.style={};this.offsetWidth=900;this.classList={add(){},remove(){},toggle(){}};}
 set innerHTML(s){this.markup=s;this.children=[...s.matchAll(/<button[^>]*data-v="([^"]*)"[^>]*>/g)].map(m=>{const e=new Element();e.dataset.v=m[1].replaceAll('&quot;','"');return e})}
 get innerHTML(){return this.markup||''} getBoundingClientRect(){return {left:0,top:0,width:900,height:600}} getContext(){return new Proxy({}, {get:()=>()=>{}})} setAttribute(){} }
 const el=s=>{if(!nodes.has(s))nodes.set(s,new Element());return nodes.get(s)};
 const document={hidden:false,querySelector:el,querySelectorAll:s=>s==='.choice'?el('#answers').children:[],addEventListener:(k,f)=>listeners[k]=f};
 const seededMath=Object.create(Math);let seed=720072;seededMath.random=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
 const context={document,Math:seededMath,devicePixelRatio:1,innerWidth:900,ResizeObserver:class{observe(){}},requestAnimationFrame:fn=>{rafs.set(++id,fn);return id},cancelAnimationFrame:i=>rafs.delete(i),setTimeout:(fn,delay)=>{timers.set(++id,{fn,delay});return id},clearTimeout:i=>timers.delete(i),performance:{now:()=>clock},localStorage:{getItem:()=>null,setItem(){}},window:{},addEventListener:(k,f)=>listeners[k]=f,setInterval:()=>++id,clearInterval:()=>{}};
 const raw=fs.readFileSync(path.join(dir,'ataque-de-palabras.js'),'utf8');
 const end=raw.lastIndexOf('})();');
 const code=raw.slice(0,end)+`globalThis.api={selectClass,start,answer,pause,state:()=>({n,deck,score,lives,locked,reviewing,deadline})};`+raw.slice(end);
 vm.runInNewContext(code,context);return {api:context.api,el,timers};
}
const game=setup();game.api.selectClass(1);game.api.start('presente');
let state=game.api.state();assert.equal(state.deck.length,10);
const q=state.deck[0],answerButton=game.el('#answers').children.find(b=>b.dataset.v===q.correct);
game.api.answer(q.correct,answerButton);assert.equal(game.api.state().score,100);assert.equal(game.api.state().lives,3);
assert([...game.timers.values()].some(t=>t.delay>=9000),'correct answer explanation remains visible');
game.api.pause();assert.equal(game.timers.size,0,'pause stops advancement');
game.el('#resume').onclick();assert(game.api.state().locked,'resume preserves the correction lock');assert.equal(game.timers.size,1);
let timer=[...game.timers.values()][0];game.timers.clear();timer.fn();assert.equal(game.api.state().n,1);
const wrongQ=game.api.state().deck[1],wrongButton=game.el('#answers').children.find(b=>b.dataset.v===wrongQ.options.find(x=>x!==wrongQ.correct));
game.api.answer(wrongButton.dataset.v,wrongButton);assert.equal(game.api.state().lives,2);
assert(game.el('#feedback').textContent.startsWith('Risposta errata.'),'wrong answer shows an Italian correction');
assert([...game.timers.values()].some(t=>t.delay>=9000),'wrong answer correction has reading time');
console.log('PASS Ataque gameplay: scoring, lives, readable corrections and pause/resume');