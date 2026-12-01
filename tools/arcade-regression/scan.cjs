const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');const{setup,root}=require('./harness.cjs');
function walk(p){return fs.readdirSync(p,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(p,e.name)):[path.join(p,e.name)])}
const pages=walk(path.join(root,'arcade')).filter(x=>x.endsWith('.html')),games=pages.filter(p=>!['index.html','embed-tasti.html','embed-diritto.html'].includes(path.basename(p)));
const results=[];
for(const full of games){const file=path.relative(root,full);let syntax=true,error=null,state=null;try{const g=setup(file);state=g.state()}catch(e){error=e.message;syntax=!/SyntaxError/.test(e.stack)}results.push({file,syntax,startup:!error,error,state});}
fs.writeFileSync(path.join(__dirname,'startup.json'),JSON.stringify(results,null,2));console.log(JSON.stringify({pages:pages.length,games:games.length,failures:results.filter(x=>x.error)},null,2));
