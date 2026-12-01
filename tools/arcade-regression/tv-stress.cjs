const fs=require('node:fs'),path=require('node:path');const{setup,root}=require('./harness.cjs');
const startup=JSON.parse(fs.readFileSync(path.join(__dirname,'startup.json'))),results=[];let checks=0,sessions=0;
const typed=['vero-o-falso','in-quale-disciplina','chi-ha-detto','che-parola-e','che-proposizione-e','caccia-al-complemento','causa-ed-effetto','viaggiatore-nel-tempo','chi-vuol-essere-promosso'];
for(const row of startup){const name=path.basename(row.file,'.html');if(!typed.includes(name))continue;const issues=[],counts={sessions:0,answered:0};
 const check=(v,label)=>{checks++;if(!v&&!issues.includes(label))issues.push(label)};
 const cause=name==='causa-ed-effetto',chrono=name==='viaggiatore-nel-tempo',char=name==='chi-vuol-essere-promosso',vf=name==='vero-o-falso';
 const expose=cause?'DATA,start,pickCause,pickEffect,get:()=>({cur,r,score,lives,done,errsRound,perfect,busy,log})':chrono?'DATA,start,place,right,get:()=>({cur,line,n,score,lives,res,busy}),set:x=>{if(x.n!==undefined)n=x.n;if(x.lives!==undefined)lives=x.lives;if(x.cur)cur=x.cur;if(x.line)line=x.line;}':char?'DATA,start,get:()=>({deck,step,shown,opts,log,locked}),choose:v=>{sel=v;confirm()}':'DATA,start,answer,get:()=>({cur,r,q,score,lives,errsRound,perfect,log,busy,t0})';
 let g;try{g=setup(row.file,{expose})}catch(e){issues.push('Avvio: '+e.message);results.push({...row,family:name,counts,issues});continue}
 const api=g.api;
 try{
 if(cause||vf||(!char&&!chrono))for(let r=0;r<8;r++){const group=api.DATA.filter(x=>x.r===r);check(group.length>=(cause?4:5),'Puntata con banca insufficiente');if(cause)check(new Set(group.map(x=>x.effetto)).size===group.length,'Effetti identici nella stessa puntata')}
 if(char){check(api.DATA.every(x=>x.indizi?.length>=4),'Indizi mancanti');check(api.DATA.every(x=>new Set(x.indizi).size===4),'Indizi duplicati');}
 if(chrono){check(api.DATA.every(x=>typeof x[2]==='string'&&x[2].trim()),'Spiegazioni cronologiche mancanti');}
 const seeds=30;
 for(let seed=1;seed<=seeds;seed++){
  g=setup(row.file,{seed,expose});const a=g.api;counts.sessions++;sessions++;
  if(cause){for(let r=0;r<8;r++){for(let k=0;k<4;k++){const l=g.el('L').querySelector(`[data-k="${k}"]`),e=g.el('R').querySelector(`[data-k="${k}"]`);check(l&&e,'Colonne incomplete');a.pickCause(l);a.pickEffect(e);counts.answered++}g.click('act',{id:'nx'})}check(g.el('endP').textContent.includes('completato'),'Partita completa non riconosciuta');}
  else if(chrono){for(let n=0;n<15;n++){const st=a.get();let i=st.line.findIndex(x=>x.y>=st.cur.y);if(i<0)i=st.line.length;check(a.right(i),'Posizione cronologica valida respinta');if(!a.right(i))break;a.place(i);counts.answered++;g.click('act',{id:'nx'})}check(g.el('endP').textContent.includes('15 carte giuste'),'Cronologia completa non raggiunta');}
  else if(char){check(new Set(a.get().deck.map(x=>x.nome)).size===10,'Personaggio ripetuto nella stessa partita');g.click('lInd');check(a.get().shown===4,'Aiuto indizi inefficace');for(let i=0;i<10;i++){a.choose(a.get().deck[i].nome);g.advance(1301);counts.answered++;g.click('act',{id:'nx'})}check(g.el('endP').textContent.includes('Hai vinto'),'Partita personaggi non completa');}
  else{for(let i=0;i<40;i++){const cur=a.get().cur;check(!!cur,'Domanda assente');a.answer(vf?cur.v:cur.a);counts.answered++;g.click('act',{id:i===39?'fin':'nx'})}check(g.el('endP').textContent.includes('40 risposte giuste su 40'),'Partita quiz non completa');}
  for(const id of ['txt','corr','rev','tl'])check(!g.el(id).innerHTML.includes('undefined'),'undefined nel riepilogo/interfaccia');
 }
 // Targeted probes use the real event callbacks and production state.
 if(!cause&&!chrono&&!char){g=setup(row.file,{expose});const a=g.api;g.click('lSave');a.answer(vf?!a.get().cur.v:'invalid');check(a.get().lives===3,'Scudo non protegge la vita');check(a.get().errsRound===1,'Scudo assegna bonus perfetto dopo errore');
  g=setup(row.file,{expose});g.advance(2000);g.visibility(true);g.advance(60000);g.visibility(false);g.advance(100);check(!g.api.get().busy,'Cronometro scade in secondo piano');
  if(vf){g=setup(row.file,{expose});g.click('lSkip');for(let i=0;i<5;i++){g.api.answer(g.api.get().cur.v);if(i<4)g.click('act',{id:'nx'})}check(g.api.get().q===5,'Cambio domanda esaurisce la puntata');}
  g=setup(row.file,{expose});for(let i=0;i<40;i++){const c=g.api.get().cur;g.api.answer([0,1,2,39].includes(i)?(vf?!c.v:'invalid'):(vf?c.v:c.a));g.click('act',{id:i===39?'fin':'nx'})}check(!g.el('endP').textContent.includes('Hai completato'),'Quarto errore finale dichiarato completamento');
 }
 if(cause){g=setup(row.file,{expose});g.click('lSave');g.api.pickCause(g.el('L').querySelector('[data-k="0"]'));g.api.pickEffect(g.el('R').querySelector('[data-k="1"]'));check(g.api.get().errsRound===1,'Scudo assegna bonus perfetto dopo errore');g.click('lHint');check(g.api.get().done===1,'Svela coppia non funziona');}
 if(chrono){g=setup(row.file,{expose});g.api.set({line:[{y:1959,t:'A',w:'Spiegazione A'}],cur:{y:1959,t:'B',w:'Spiegazione B'}});if(new Set(g.api.DATA.map(x=>x[0])).size<g.api.DATA.length)check(g.api.right(0)&&g.api.right(1),'Date uguali presenti ma impossibili da posizionare');
 g=setup(row.file,{expose});g.api.set({line:[{y:1900,t:'A',w:'A'}],cur:{y:2000,t:'B',w:'B'}});g.click('lSave');g.api.place(0);check(g.api.get().res[0]===false,'Scudo registra errore come risposta corretta');
 g=setup(row.file,{expose});g.api.set({n:14,lives:0,line:[{y:1900,t:'A',w:'A'}],cur:{y:2000,t:'B',w:'B'}});g.api.place(0);g.click('act',{id:'nx'});check(g.el('endP').textContent.includes('si è fermata'),'Quarto errore finale dichiarato completamento');}
 }catch(e){issues.push('Eccezione durante il test: '+e.message)}
 results.push({file:row.file,family:name,counts,issues});
}
fs.writeFileSync(path.join(__dirname,'tv-results.json'),JSON.stringify({checks,sessions,results},null,2));console.log(JSON.stringify({games:results.length,checks,sessions,clean:results.filter(x=>!x.issues.length).length,issues:results.filter(x=>x.issues.length).map(x=>({file:x.file,issues:x.issues,counts:x.counts}))},null,2));
