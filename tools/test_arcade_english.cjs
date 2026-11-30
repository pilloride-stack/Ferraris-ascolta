const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const base = path.join(__dirname, '../arcade/inglese-1-2');
function source(name) { return fs.readFileSync(path.join(base, name), 'utf8'); }
function inline(name) { return source(name).match(/<script>([\s\S]*?)<\/script>/)[1]; }
function bankPrefix(name, from, to, expose) {
  const code = name.endsWith('.js') ? source(name) : inline(name);
  const context = {Math, parse: s => s.split(',').map(x => x.split('|'))};
  vm.runInNewContext(code.slice(code.indexOf(from), code.indexOf(to)) + `\nglobalThis.result=${expose};`, context);
  return context.result;
}
const shuffle = `const shuffle=a=>[...a];`;
const attack = source('word-attack-categories.js');
const ac = {Math};
vm.runInNewContext(shuffle + attack.slice(attack.indexOf('const q='), attack.indexOf('let deck=')) + ';globalThis.result=banks;', ac);
let questionCount = 0;
for (const groups of Object.values(ac.result)) for (const group of Object.values(groups)) {
  for (const q of group.questions) {
    questionCount++;
    assert(q.options.includes(q.correct), q.text);
    assert.equal(new Set(q.options).size, q.options.length, q.text);
    assert(q.options.length >= 3 && q.options.length <= 4, q.text);
    assert(!/\b(She|They) (was|were) raining\b/.test(q.text.replace('___', q.correct)));
    assert(!(/\bMia\b/.test(q.text) && q.options.some(o => o.startsWith('does '))), q.text);
  }
}
const londonCode = inline('survive-in-london.html');
const lc = {Math};
vm.runInNewContext(shuffle + londonCode.slice(londonCode.indexOf('const easy='), londonCode.indexOf('let deck=')) + ';globalThis.result={banks,routes,missionGroups};', lc);
for (const [level, items] of Object.entries(lc.result.banks)) {
  assert.equal(items.length, 100);
  for (const q of items) {
    assert.equal(q.length, 7);
    assert.equal(new Set([q[3], ...q[4]]).size, 4);
    assert(!/How much is (these|those)/.test(q[3]));
    if (q[5] === 'PROBLEM SOLVING' && q[2].includes('line')) {
      assert(/delayed|suspended/.test(q[2]));
    }
  }
  for (const route of lc.result.routes[level]) assert(items.some(q => route.includes(q[5])));
  for (const group of Object.values(lc.result.missionGroups[level])) {
    assert(items.filter(q => group[2].includes(q[5])).length >= 8, group[0]);
  }
}
const jumper = bankPrefix('word-jumper.html', 'const data=', 'let cls=', 'data');
for (const groups of Object.values(jumper)) {
  assert.equal(Object.values(groups).flat().length, 100);
  assert(Object.values(groups).every(g => g.length === 20));
}
const allPairs = Object.values(jumper).flatMap(g => Object.values(g).flat());
assert(allPairs.some(([it, en]) => it === 'Scadenza' && en === 'deadline'));
assert(allPairs.some(([it, en]) => it === 'Richiamare' && en === 'call back'));
assert(!allPairs.some(([it, en]) => it === 'Abbattere' && en === 'break down'));
for (const name of ['secret-transmission.html', 'survive-in-london.html', 'word-jumper.html', 'verb-invaders.html']) {
  new vm.Script(inline(name), {filename:name});
}
new vm.Script(attack);
console.log(`PASS: ${questionCount} grammar questions; 200 London situations with route coverage; 200 vocabulary pairs; unique choices; corrected translations; syntax.`);
