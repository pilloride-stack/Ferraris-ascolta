const fs=require('node:fs'),path=require('node:path');const{setup,E}=require('./harness.cjs');
const results=[];let checks=0,sessions=0;
function run(file,expose,test,seeds=30){const row={file,counts:{sessions:0,answered:0},issues:[],limits:[]};const check=(v,msg)=>{checks++;if(!v&&!row.issues.includes(msg))row.issues.push(msg)};
 try{for(let seed=1;seed<=seeds;seed++){const g=setup(file,{seed,expose});row.counts.sessions++;sessions++;test(g,check,row)}}catch(e){row.limits.push(e.stack.split('\n').slice(0,4).join('\n'))}results.push(row)}
for(const cl of [1,2]){
 const prefix='arcade/diritto-'+cl+'/';
 for(const name of cl===1?['lex-quiz','economia-quiz','vero-falso','hp-costituzione']:['quiz-parlamento','economia-avanzata','vero-falso','battle-equilibrio']){
  const vf=name==='vero-falso',hp=name==='hp-costituzione',simple=['economia-avanzata','battle-equilibrio'].includes(name);
  let expose='restart,nextQ,answer,get:()=>({questions,qi,score,correct,answered})';
  run(prefix+name+'.html',expose,(g,check,row)=>{
   const a=g.api;
   for(let i=0;i<10;i++){const st=a.get(),q=st.questions[st.qi];check(!!q,'Domanda assente');
    if(vf)a.answer(q.a);
    else if(hp){const b=g.el('options').children.find(b=>b.innerHTML.includes(q.c));check(!!b,'Risposta corretta non renderizzata');a.answer(b,true,q.c)}
    else{const area=g.el(simple?'optsArea':'options'),c=area.children.findIndex(b=>b.innerHTML.includes(q.o[q.c]));check(c>=0,'Risposta corretta non renderizzata');if(simple)a.answer(c,c,q);else if(cl===1){const arr=g.eval('currentShuffled');a.answer(c,c,arr,arr[c])}else a.answer(c,c,q)}
    row.counts.answered++;const after=a.get().score;
    if(vf)a.answer(!q.a);check(a.get().score===after,'Doppia risposta altera punteggio');a.nextQ();
   }check(a.get().correct===10,'Partita tutta corretta non registra 10/10');check(g.el('endScreen').style.display==='flex','Schermata finale non raggiunta');
   a.restart();check(a.get().qi===0&&a.get().score===0,'Riavvio non azzera stato');
   if(['lex-quiz','economia-quiz','quiz-parlamento','vero-falso'].includes(name)){g.visibility(true);g.advance(60000,0);check(!a.get().answered,'Cronometro scade in secondo piano');g.visibility(false)}
  });
 }
 run(prefix+(cl===1?'abbina-fonte':'abbina-istituzione')+'.html','restart,nextRound,pick,get:()=>({rounds,ri,score,correct,errors,done,busy})',(g,check,row)=>{
  const a=g.api,rounds=a.get().rounds.length;
  for(let r=0;r<rounds;r++){const cards=g.document.querySelectorAll('.card,.m-card'),left=cards.filter(b=>b.classList.contains('fonte-card')||b.classList.contains('inst-card')||b.parentElement?.id==='colL');
   // Find each actual pair through the data attribute used by the production callback.
   const by=new Map();for(const c of cards){const k=String(c.dataset.i);if(!by.has(k))by.set(k,[]);by.get(k).push(c)}
   check(by.size>0,'Coppie non renderizzate');for(const pair of by.values()){if(pair.length!==2)continue;a.pick(pair[0],'L');a.pick(pair[1],'R');row.counts.answered++}check(a.get().done===a.get().rounds[r].length,'Round abbinamenti non completo');a.nextRound()}
  check(g.el('endScreen').style.display==='flex','Abbinamenti: finale non raggiunto');
 });
}
const latins=[['latino-1','gladiator-quiz'],['latino-1','fulmini-latini'],['latino-1','declinatio'],['latino-1','tabella-casi'],['latino-1','costruisci-frase'],['latino-2','coniuga'],['latino-2','imperator-quiz'],['latino-2','periodo-ipotetico'],['latino-2','pronomi-battaglia'],['latino-2','traduci-fulmine']];
for(const[cl,name]of latins){const file=`arcade/${cl}/${name}.html`;
 if(name==='gladiator-quiz'){run(file,'startGame,selectOpt,nextQuestion,get:()=>({questions,qi,score,correct,answered})',(g,check,row)=>{g.api.startGame();const n=g.api.get().questions.length;for(let i=0;i<n;i++){const st=g.api.get();const q=st.questions[st.qi];g.api.selectOpt(q.ci??q.c??q.correct);row.counts.answered++;g.api.nextQuestion()}check(g.api.get().correct===n,'Gladiator: partita corretta incompleta')});continue}
 if(name==='costruisci-frase'){run(file,'restartGame,checkAnswer,nextQ,get:()=>({questions,qi,totalCorrect,totalScore,zoneWords,answered}),setWords:v=>zoneWords=v',(g,check,row)=>{const n=g.api.get().questions.length;for(let i=0;i<n;i++){const st=g.api.get(),q=st.questions[st.qi];g.api.setWords(q.words??q.ordine??q.latino??[]);g.api.checkAnswer();g.api.nextQ();row.counts.answered++}check(g.api.get().totalCorrect===n,'Costruisci frase: partita corretta incompleta')});continue}
 if(name==='tabella-casi'){run(file,'restartGame,checkTable,nextNoun,get:()=>({questions,qi,totalCorrectCells,totalScore,currentMask})',(g,check,row)=>{const n=g.api.get().questions.length;for(let i=0;i<n;i++){const st=g.api.get(),q=st.questions[st.qi],inputs=g.document.querySelectorAll('#tbl-body input');check(inputs.length>0,'Tabella senza celle compilabili');inputs.forEach(inp=>inp.value=q[inp.dataset.col][+inp.dataset.idx]);g.api.checkTable();g.api.nextNoun();row.counts.answered++}check(g.api.get().totalScore>0,'Tabella: nessun punto su risposte corrette')});continue}
 if(name==='declinatio'){run(file,'restartGame,selectCaso,selectNumero,nextStep,get:()=>({questions,qi,totalCorrect,totalScore,fase})',(g,check,row)=>{const n=g.api.get().questions.length;for(let i=0;i<n;i++){const st=g.api.get(),q=st.questions[st.qi];g.api.selectCaso(q.caso,new E());g.advance(1401,0);check(g.api.get().fase===1,'Passaggio al numero non avvenuto');g.api.selectNumero(q.numero,new E());g.advance(201,0);g.api.nextStep();row.counts.answered++}check(g.api.get().totalCorrect===n,'Declinatio: partita corretta incompleta')});continue}
 if(name==='coniuga'){run(file,'restartGame,checkAnswer,nextQ,get:()=>({questions,qi,score,correct,timeLeft})',(g,check,row)=>{const n=g.api.get().questions.length;for(let i=0;i<n;i++){const st=g.api.get();g.el('answer-input').value=st.questions[st.qi].form;g.api.checkAnswer();g.api.nextQ();row.counts.answered++}check(g.api.get().correct===n,'Coniuga: partita corretta incompleta');g.api.restartGame();g.advance(60000,0);check(!g.el('btn-next').hidden,'Tempo scaduto con risposta vuota blocca la partita');g.api.restartGame();g.el('answer-input').value='';g.api.checkAnswer();const before=g.api.get().timeLeft;g.advance(3000,0);check(g.api.get().timeLeft<before,'Invio vuoto arresta il cronometro')});continue}
 const fn=name==='fulmini-latini'?'selectOpt':'select',next=['imperator-quiz'].includes(name)?'nextQ':'advance';
 run(file,`restartGame,${fn},${next},get:()=>({questions,qi,score,${name==='pronomi-battaglia'?'hpPlayer,hpEnemy':'correct'},${name==='imperator-quiz'?'timeLeft':'answered'}})`,(g,check,row)=>{
  const n=g.api.get().questions.length;
  for(let i=0;i<n;i++){const st=g.api.get(),q=st.questions[st.qi];let value;
   if(name==='fulmini-latini')value=q._dir==='lat2ita'?q.ita:q.lat;
   else if(name==='traduci-fulmine')value=q._dir==='lat2ita'?q.ita:q.lat;
   else value=q.a??q.ans;
   const btn=g.el('opts').children.find(b=>b.textContent===value)||new E();
   if(name==='fulmini-latini')g.api.selectOpt(btn,value,value);
   else if(name==='traduci-fulmine')g.api.select(btn,value,value);
   else if(name==='imperator-quiz')g.api.select(btn,value,value,q);
   else g.api.select(btn,value,q);
   row.counts.answered++;g.api[next]();
  }
  check(name==='pronomi-battaglia'?g.api.get().hpEnemy<=0:g.api.get().correct===n,'Latino: partita corretta incompleta');
 });
}
fs.writeFileSync(path.join(__dirname,'custom-results.json'),JSON.stringify({checks,sessions,results},null,2));console.log(JSON.stringify({checks,sessions,games:results.length,results},null,2));
