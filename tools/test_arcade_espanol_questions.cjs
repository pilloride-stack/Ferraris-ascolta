const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const file=path.join(__dirname,'../arcade/espanol-1-2/ataque-de-palabras.js');
const source=fs.readFileSync(file,'utf8');
new vm.Script(source);
const cut=source.indexOf('\nlet deck=');
const context={Math};
vm.runInNewContext(source.slice(0,cut)+'\nglobalThis.result=banks;})();',context);
const banks=context.result;
assert.deepEqual(Object.keys(banks).sort(),['1','2']);
const allTexts=[];
for(const [level,groups] of Object.entries(banks)){
  assert.equal(Object.keys(groups).length,5,'five categories per class');
  const texts=[];
  for(const [key,group] of Object.entries(groups)){
    assert.equal(group.questions.length,10,level+' '+key+' supports a full ten-wave mission');
    for(const q of group.questions){
      assert(q.text && q.why && q.topic,'question has prompt, topic and explanation');
      assert(q.options.includes(q.correct),'correct option is present');
      assert.equal(q.options.length,4);
      assert.equal(new Set(q.options).size,4,'distractors are unique');
      texts.push(q.text);
    }
  }
  assert.equal(new Set(texts).size,texts.length,'no repeated prompt within class');
  allTexts.push(...texts);
}
assert.equal(new Set(allTexts).size,allTexts.length,'class banks are distinct');
assert(Object.keys(banks[1]).some(k=>k.toLowerCase().includes('perfecto')),'class I covers pretérito perfecto');
assert(Object.keys(banks[1]).some(k=>k.toLowerCase().includes('imperfecto')),'class I covers imperfecto');
assert(Object.keys(banks[2]).some(k=>k.toLowerCase().includes('indefinido')),'class II covers pretérito indefinido');
assert(Object.keys(banks[2]).some(k=>k.toLowerCase().includes('futuro')),'class II covers futuro');
assert(Object.keys(banks[2]).some(k=>k.toLowerCase().includes('camino')),'class II covers Camino de Santiago');
console.log('PASS Ataque de palabras: 100 unique questions, 10 per category, four unique answer options each');