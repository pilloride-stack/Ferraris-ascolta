const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process');
const dir=path.join(__dirname,'arcade-regression');
for(const name of ['scan','tv-stress','custom-stress','action-stress','art-stress','edge-stress','content-boundaries']){
 const p=spawnSync(process.execPath,[path.join(dir,name+'.cjs')],{encoding:'utf8'});
 if(p.status!==0){console.error(p.stderr||p.stdout);process.exit(1)}
}
const startup=JSON.parse(fs.readFileSync(path.join(dir,'startup.json')));
const suites=['tv','custom','action','art'].map(n=>JSON.parse(fs.readFileSync(path.join(dir,n+'-results.json'))));
const edges=JSON.parse(fs.readFileSync(path.join(dir,'edge-results.json')));
const bad=startup.filter(x=>x.error).map(x=>({file:x.file,issues:[x.error]}));
for(const d of suites)bad.push(...d.results.filter(x=>x.issues.length||x.limits?.length));
bad.push(...edges.rows.filter(x=>x.issues.length));
if(bad.length){console.error(JSON.stringify(bad,null,2));process.exit(1)}
console.log(JSON.stringify({result:'PASS',games:startup.length,checks:suites.reduce((n,x)=>n+x.checks,edges.checks+82),sessions:suites.reduce((n,x)=>n+x.sessions,0)}));
