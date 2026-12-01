const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const html = fs.readFileSync(path.join(__dirname, '../arcade/espanol-1-2/salto-de-palabras.html'), 'utf8');
const scriptStart = html.indexOf('<script>') + '<script>'.length;
const scriptEnd = html.indexOf('</script>', scriptStart);
new vm.Script(html.slice(scriptStart, scriptEnd));
const dataStart = html.indexOf('const data=') + 'const data='.length;
const dataEnd = html.indexOf(';\nlet cls=1', dataStart);
assert(dataEnd > dataStart, 'Spanish vocabulary data must be present');
const data = JSON.parse(html.slice(dataStart, dataEnd));
assert.deepEqual(Object.keys(data).sort(), ['1','2']);
const totals = {'1':116, '2':100};
for (const [level, categories] of Object.entries(data)) {
  const words = Object.values(categories).flat();
  assert.equal(words.length, totals[level], 'class ' + level + ' word count');
  assert.equal(new Set(words.map(item => item[0])).size, words.length, 'class ' + level + ' has repeated prompts');
  for (const [category, items] of Object.entries(categories)) {
    assert(category === category.toLocaleUpperCase('es-ES'), 'category label is Spanish uppercase: ' + category);
    for (const pair of items) {
      assert.equal(pair.length, 2, category + ' entries are Spanish/Italian pairs');
      assert(pair[0].trim() && pair[1].trim(), category + ' has no empty vocabulary');
    }
  }
}
const first = new Set(Object.values(data[1]).flat().map(x => x[0]));
for (const [word] of Object.values(data[2]).flat()) assert(!first.has(word), 'class II repeats class I word: ' + word);
for (const word of ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre','la primavera','el verano','el otoño','el invierno']) assert(html.includes(word), 'class I syllabus term missing: ' + word);
for (const word of ['lunes','martes','miércoles','jueves','viernes','sábado','domingo']) assert(html.includes(word), 'class I weekday missing: ' + word);
for (const word of ['el Camino Francés','el Camino del Norte','el Camino Portugués','la Vía de la Plata','Santiago de Compostela']) assert(html.includes(word), 'class II Camino term missing: ' + word);
assert(html.includes('¡TRADUCE LA PALABRA Y ABRE EL PORTAL!'), 'Spanish game command is present');
assert(html.includes('Risposta errata. La traduzione corretta è:'), 'error explanation remains Italian');
assert(html.includes('ferraris-es-salto-'), 'Spanish record key is isolated from English');
assert(html.includes('deck=shuffle(pool).slice(0,10)'), '10-word round selection is preserved');
assert(html.includes('lives=3'), 'three lives are preserved');
console.log('PASS Spanish word bank, localization, progression and mechanics');