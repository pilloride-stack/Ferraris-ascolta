const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const assert = require('node:assert/strict');
const dir = path.join(__dirname, '../arcade/inglese-1-2');
class Element {
  constructor() { this.hidden = false; this.dataset = {}; this.textContent = ''; this.children = []; this.style = {}; this.attrs = {}; this.classes = new Set(); this.classList = {add:c=>this.classes.add(c),remove:c=>this.classes.delete(c),toggle:(c,on)=>on?this.classes.add(c):this.classes.delete(c)}; }
  set innerHTML(text) {
    this.markup = text;
    this.children = [...text.matchAll(/<button[^>]*data-v="([^"]*)"[^>]*>/g)].map(m=>{
      const b = new Element(); b.dataset.v = m[1].replaceAll('&quot;', '"'); return b;
    });
  }
  get innerHTML() { return this.markup || ''; }
  setAttribute(k,v) { this.attrs[k] = v; }
}
const elements = new Map();
const el = key => { if (!elements.has(key)) elements.set(key, new Element()); return elements.get(key); };
const listeners = {};
const document = {hidden:false,querySelector:el,querySelectorAll:s=>s==='.choice'?el('#choices').children:[],addEventListener:(k,fn)=>listeners[k]=fn};
const timers = new Map(); let timerID=0;
const storage = new Map(); const localStorage = {getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)};
const clips=[];
class Audio {
  constructor(src) {this.src=src;this.paused=false;clips.push(this);}
  play() {this.onplaying?.(); return Promise.resolve();}
  pause() {this.paused=true;}
}
const context = {document,window:{localStorage},localStorage,Math,Audio,
  setTimeout:(fn,delay)=>{timers.set(++timerID,{fn,delay});return timerID;},
  clearTimeout:id=>timers.delete(id)};
for (const name of ['secret-transmission-bank.js','secret-transmission-deck.js']) vm.runInNewContext(fs.readFileSync(path.join(dir,name),'utf8'),context);
let code=fs.readFileSync(path.join(dir,'secret-transmission.html'),'utf8').match(/<script>([\s\S]*?)<\/script>/)[1];
const last=code.lastIndexOf('})();');
code=code.slice(0,last)+`globalThis.api={selectClass,start,load,answer,transmit};globalThis.state=()=>({n,score,lives,locked,reviewing,deck,mission,level});`+code.slice(last);
vm.runInNewContext(code,context);
context.api.selectClass(1); context.api.start('time');
assert.equal(context.state().deck.length,1,'Draw only the case actually displayed');
const first=context.state().deck[0];
assert(clips.at(-1).src.endsWith(first.audioFile));
const correct=el('#choices').children.find(b=>b.dataset.v===first.answer);
context.api.answer(first.answer,correct);
assert.equal(context.state().score,100);
assert(context.state().locked && context.state().reviewing);
assert([...timers.values()][0].delay>=12000);
context.api.answer(first.answer,correct);
assert.equal(context.state().score,100,'Double clicks cannot score twice');
context.api.transmit();
assert.equal(timers.size,0,'Review replay suspends advancement');
clips.at(-1).onended();assert.equal(timers.size,1);
document.hidden=true;listeners.visibilitychange();assert.equal(timers.size,0);
document.hidden=false;listeners.visibilitychange();assert.equal(timers.size,1);
const next=[...timers.values()][0];timers.clear();next.fn();
assert.equal(context.state().n,1);assert.notEqual(context.state().deck[1].id,first.id);
assert.equal(el('#caseNo').textContent,'2/8');
const activeClip=clips.at(-1);
const second=context.state().deck[1];
el('#menu').onclick();
assert(activeClip.paused);assert.equal(timers.size,0);
assert(context.state().locked && !context.state().reviewing);
context.api.start('time');
assert(![first.id,second.id].includes(context.state().deck[0].id));
for(let i=0;i<8;i++){
  const item=context.state().deck[i]; const b=el('#choices').children.find(b=>b.dataset.v===item.answer);
  context.api.answer(item.answer,b);const timer=[...timers.values()][0];timers.clear();timer.fn();
}
assert.equal(context.state().n,8);assert(!el('#modal').hidden);
assert.equal(timers.size,0);
console.log('PASS: case playback, review duration, double clicks, replay, background tab, menu cancellation, no-repeat restart, eight-case completion.');
