const fs=require('node:fs'),path=require('node:path');const{setup}=require('./harness.cjs');const rows=[];let checks=0;
function test(file,expose,fn){const g=setup(file,{expose}),issues=[];const check=(v,m)=>{checks++;if(!v)issues.push(m)};try{fn(g,check)}catch(e){issues.push('Errore: '+e.message)}rows.push({file,issues})}
for(const cl of ['cliii','cliv','clv']){
 const p='arcade/filosofia/'+cl+'/';
 test(p+'vero-o-falso.html','answer,get:()=>({cur,score,q}),start',(g,c)=>{g.click('lSave');g.api.answer(!g.api.get().cur.v);for(let i=1;i<5;i++){g.click('act',{id:'nx'});g.api.answer(g.api.get().cur.v)}c(!g.el('msg').textContent.includes('Puntata perfetta'),'Bonus perfetto attribuito dopo errore protetto')});
}
for(const [file,kind]of [['arcade/fisica-3/force-arena.html','force'],['arcade/fisica-3/graph-runner.html','graph']]){
 const isForce=kind==='force';test(file,isForce?'begin,answer,home,get:()=>({i,lives,deck}),mute:()=>sound=false':'begin,pick,home,get:()=>({r,lives,deck}),mute:()=>sound=false',(g,c)=>{g.api.mute();g.api.begin(isForce?'balance':'reading');for(let i=0;i<3;i++){const q=g.api.get().deck[i];if(isForce)g.api.answer('sbagliata',q.a);else g.api.pick('sbagliata',q.a);g.advance(isForce?1701:1801,0)}c(g.api.get().lives===0&&!g.el('end').hidden,'Tre errori non terminano la partita');for(let i=0;i<100;i++){g.api.home();g.api.begin(isForce?'balance':'reading')}c(g.state().tasks===0,'Riavvii lasciano timer pendenti')});
}
fs.writeFileSync(path.join(__dirname,'edge-results.json'),JSON.stringify({checks,rows},null,2));console.log(JSON.stringify({checks,rows}));
