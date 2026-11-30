const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..');
const dir = path.join(root, 'arcade/inglese-1-2');
const bank = JSON.parse(fs.readFileSync(path.join(dir, 'secret-transmission-bank.json')));
const context = {window: {}};
vm.runInNewContext(fs.readFileSync(path.join(dir, 'secret-transmission-deck.js'), 'utf8'), context);
const create = options => context.window.FerrarisSecretDeck.create({
  cases: bank.cases, version: bank.version, ...options
});
const storage = () => {
  const map = new Map();
  return {getItem: k => map.get(k) || null, setItem: (k, v) => map.set(k, v)};
};
assert.equal(bank.cases.length, 400);
assert.equal(new Set(bank.cases.map(c => c.audio)).size, 400);
for (const level of [1, 2]) {
  const cats = [...new Set(bank.cases.filter(c => c.level === level).map(c => c.cat))];
  assert.equal(cats.length, 5);
  for (const cat of cats) {
    const saved = storage();
    let deck = create({storage: saved});
    const seen = [];
    for (let i = 0; i < 40; i++) {
      // Recreate the page after abandoned and completed operations.
      if (i % 3 === 0) deck = create({storage: saved});
      const item = deck.draw(level, [cat]);
      seen.push(item.id);
      assert.equal(item.difficulty, Math.floor(i / 10) + 1);
    }
    assert.equal(new Set(seen).size, 40, `${level}/${cat}: early repeat`);
    assert.equal(deck.draw(level, [cat]).difficulty, 1);
  }
  const saved = storage(), deck = create({storage: saved});
  const first = deck.draw(level, [cats[0]]);
  const all = [first];
  for (let i = 1; i < 200; i++) all.push(deck.draw(level, cats));
  assert.equal(new Set(all.map(c => c.id)).size, 200, 'Mixed and themed history must agree');
  assert.equal(deck.draw(level, cats).difficulty, 1);
}
for (const saved of [undefined,
  {getItem() {throw Error('blocked');}, setItem() {throw Error('blocked');}},
  {getItem() {return '[]';}, setItem() {throw Error('quota');}},
  {getItem() {return '{invalid';}, setItem() {}}]) {
  const deck = create({storage: saved});
  const ids = Array.from({length: 40}, () => deck.draw(1, ['time']).id);
  assert.equal(new Set(ids).size, 40, 'No repeats when localStorage fails');
}
const html = fs.readFileSync(path.join(dir, 'secret-transmission.html'), 'utf8');
assert(!html.includes('SpeechSynthesisUtterance'));
new vm.Script(html.match(/<script>([\s\S]*?)<\/script>/)[1]);
for (const item of bank.cases) {
  assert.equal(new Set([item.answer, ...item.wrong]).size, 4);
  assert.equal(item.dialogue.length, 2);
  assert.equal(new Set(item.dialogue.map(t => t.voice)).size, 2);
  assert(item.dialogue.every(t => t.voice.startsWith('en-GB-Chirp3-HD-')));
  assert(item.audioFile.includes(item.id));
}
console.log('PASS: 400 cases; progressive difficulty; complete cycles; reloads; mixed history; storage failures; British voice pairs; JavaScript syntax.');
