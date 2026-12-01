const fs=require('node:fs');const vm=require('node:vm');const path=require('node:path');const h=fs.readFileSync(path.join(__dirname,'../arcade/espanol-1-2/invasores-verbales.html'),'utf8');const s=h.match(/<script>([\s\S]*?)<\/script>/)[1];new vm.Script(s);
function decode(name){const re=new RegExp('const '+name+'=\\x60([^\\x60]*)\\x60\\.split');const m=s.match(re);if(!m)throw Error('Missing '+name);return m[1].split('|').map(x=>x.split(','))}
const a=decode('first'),b=decode('second');if(a.length!==35||b.length!==35)throw Error('Expected 35 verbs per class: '+a.length+'/'+b.length);
for(const [n,list] of [['I',a],['II',b]]){if(list.some(v=>v.length!==3||v.some(x=>!x)))throw Error('Bad tuple class '+n);const inf=list.map(v=>v[0]);if(new Set(inf).size!==inf.length)throw Error('Repeated infinitive class '+n)}
const en=['PAST SIMPLE','PILOT SECTORS','ACE SECTORS','SELECT SECTOR','DEFENCE LINE','HYPER COMBO','EARTH LANGUAGE'];if(en.some(x=>h.includes(x)))throw Error('English UI remains');
if(!h.includes('Rileggi la forma prima della prossima ondata.'))throw Error('Missing Italian corrective feedback');
if(!s.includes('for(let tier=0;tier<3;tier++)'))throw Error('Missing progressive 3-tier deck');
if(!s.includes("level===1?'PRESENTE · YO':'PRETÉRITO INDEFINIDO · YO'")||!s.includes("level===1?'PRETÉRITO PERFECTO · YO':'FUTURO · YO'"))throw Error('Grade forms not mapped');
if(!h.includes('<html lang="es">')||!h.includes('<h1>INVASORES VERBALES</h1>'))throw Error('Spanish page metadata missing');
if(!h.includes('id="lock">INTERCEPTAR'))throw Error('Spanish command missing');
