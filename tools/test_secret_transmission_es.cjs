const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..');
const dir = path.join(root, 'arcade/espanol-1-2');
const bank = JSON.parse(fs.readFileSync(path.join(dir, 'transmision-secreta-bank.json'), 'utf8'));
assert.equal(bank.version, 'transmision-es-v1');
assert.equal(bank.cases.length, 400);
assert.equal(new Set(bank.cases.map(c => c.id)).size, 400);
assert.equal(new Set(bank.cases.map(c => c.audio)).size, 400);
assert.equal(new Set(bank.cases.map(c => c.audioFile)).size, 400);
assert.equal(new Set(bank.cases.map(c => c.question.trim().toLowerCase())).size, 400, 'Repeated comprehension prompt');
const categories = ['comunicacion', 'tiempo', 'serestar', 'viajes', 'espana'];
for (const level of [1, 2]) {
  const cases = bank.cases.filter(c => c.level === level);
  assert.equal(cases.length, 200);
  assert.deepEqual([...new Set(cases.map(c => c.cat))].sort(), [...categories].sort());
  for (const cat of categories) {
    const group = cases.filter(c => c.cat === cat);
    assert.equal(group.length, 40, `class ${level}/${cat}`);
    for (let band = 1; band <= 4; band++)
      assert.equal(group.filter(c => c.difficulty === band).length, 10, `class ${level}/${cat}/${band}`);
  }
}
for (const item of bank.cases) {
  assert.equal(new Set([item.answer, ...item.wrong]).size, 4, item.id);
  assert.equal(item.dialogue.length, 2, item.id);
  assert.deepEqual(item.dialogue.map(t => t.voice).sort(),
    ['es-ES-Chirp3-HD-Autonoe', 'es-ES-Chirp3-HD-Umbriel'].sort());
  assert(item.dialogue.every(t => t.text.startsWith('Agente: ') || t.text.startsWith('Control: ')));
  assert(item.audioFile.startsWith('v1/') && item.audioFile.endsWith('.mp3'));
}
const deckSource = fs.readFileSync(path.join(root, 'arcade/inglese-1-2/secret-transmission-deck.js'), 'utf8');
const context = {window: {}};
vm.runInNewContext(deckSource, context);
const storage = () => { const map = new Map(); return {getItem:k=>map.get(k)||null,setItem:(k,v)=>map.set(k,v)}; };
const create = saved => context.window.FerrarisSecretDeck.create({cases:bank.cases,version:bank.version,storage:saved,random:()=>0});
for (const level of [1, 2]) for (const cat of categories) {
  const saved = storage(), deck = create(saved), drawn = [];
  for (let i=0;i<40;i++) drawn.push(deck.draw(level,[cat]));
  assert.equal(new Set(drawn.map(c=>c.id)).size,40,`early repeat ${level}/${cat}`);
  assert.equal(deck.draw(level,[cat]).difficulty,1,`cycle reset ${level}/${cat}`);
}
for (const level of [1, 2]) {
  const saved = storage(); let deck = create(saved); const mixed = [];
  for (let i=0;i<200;i++) {
    if (i % 5 === 0) deck = create(saved);
    mixed.push(deck.draw(level, categories));
  }
  assert.equal(new Set(mixed.map(c=>c.id)).size,200,`mixed early repeat class ${level}`);
  assert.equal(deck.draw(level,categories).difficulty,1,`mixed cycle reset class ${level}`);
}
const html = fs.readFileSync(path.join(dir, 'transmision-secreta.html'), 'utf8');
assert(html.includes('transmision-secreta-bank.js'));
assert(html.includes('../inglese-1-2/secret-transmission-deck.js'));
assert(html.includes('audio/transmision-secreta/'));
assert(!html.includes('SpeechSynthesisUtterance'));
assert(html.includes('FerrarisSecretDeck'));
const hub = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
for (const name of ['transmision-secreta.html','sobrevive-en-madrid.html','ataque-de-palabras.html','invasores-verbales.html','salto-de-palabras.html'])
  assert(hub.includes(`href="${name}"`), `hub link missing: ${name}`);
assert(hub.includes('<html lang="es">'));
const script = html.split('<script>')[1]?.split('</script>')[0];
assert(script, 'inline game script found');
new vm.Script(script);
console.log('PASS: 400 Spanish cases; 200 per class; category/difficulty balance; unique cases/options/audio paths; Spanish Chirp voices; no-repeat themed and mixed cycles; page wiring and JavaScript syntax.');
