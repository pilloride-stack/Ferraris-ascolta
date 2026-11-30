/* One history per class/category, shared by themed and mixed operations. */
(() => {
  'use strict';
  function createDeck({cases, version, storage, random = Math.random}) {
    const memory = new Map();
    let storageDisabled = !storage;
    const keyFor = (level, cat) => `ferraris-secret-history-${version}-${level}-${cat}`;
    function read(level, cat) {
      const key = keyFor(level, cat);
      let ids = memory.get(key) || [];
      try {
        const saved = storageDisabled ? null : JSON.parse(storage.getItem(key) || 'null');
        if (Array.isArray(saved)) ids = saved.filter(x => typeof x === 'string');
      } catch (_) { storageDisabled = true; }
      return new Set(ids);
    }
    function save(level, cat, seen) {
      const key = keyFor(level, cat), ids = [...seen];
      memory.set(key, ids);
      try { if (!storageDisabled) storage.setItem(key, JSON.stringify(ids)); } catch (_) { storageDisabled = true; }
    }
    function draw(level, categories) {
      const candidates = [];
      for (const cat of categories) {
        const source = cases.filter(c => c.level === level && c.cat === cat);
        if (!source.length) continue;
        const seen = read(level, cat), remaining = source.filter(c => !seen.has(c.id));
        candidates.push(...remaining);
      }
      if (!candidates.length) {
        if (!cases.some(c => c.level === level && categories.includes(c.cat))) {
          throw new Error('No transmissions available');
        }
        for (const cat of categories) save(level, cat, new Set());
        return draw(level, categories);
      }
      const difficulty = Math.min(...candidates.map(c => c.difficulty));
      const tier = candidates.filter(c => c.difficulty === difficulty);
      const chosen = tier[Math.floor(random() * tier.length)];
      const seen = read(level, chosen.cat);
      seen.add(chosen.id);
      save(level, chosen.cat, seen);
      return chosen;
    }
    return {draw};
  }
  window.FerrarisSecretDeck = {create: createDeck};
})();
