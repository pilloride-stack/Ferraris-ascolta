const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');const{setup}=require('./harness.cjs');let checks=0;
for(const subject of ['filosofia/cliii','filosofia/cliv','filosofia/clv','arte/cliii','arte/cliv']){
 const file='arcade/'+subject+'/vero-o-falso.html',expose='DATA,answer,get:()=>({cur,q,r})';
 for(let r=0;r<8;r++){const g=setup(file,{expose});for(let i=0;i<r*5+4;i++){g.api.answer(g.api.get().cur.v);g.click('act',{id:'nx'})}const old=g.api.get().cur;g.click('lSkip');assert.notEqual(g.api.get().cur,old);g.api.answer(g.api.get().cur.v);assert.equal(g.api.get().q,5);checks+=2;}
}
for(const cl of ['cliv','clv']){
 const g=setup('arcade/filosofia/'+cl+'/viaggiatore-nel-tempo.html',{expose:'DATA'});assert(g.api.DATA.every(e=>e[0]>0&&!e[3]));checks++;
}
console.log(JSON.stringify({result:'PASS',checks}));
