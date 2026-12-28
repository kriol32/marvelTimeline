// Prüft die Titelliste: node check.mjs
import assert from 'node:assert';
import { TITLES, UNIVERSES } from './titles.js';

assert.equal(new Set(TITLES.map(t => t.id)).size, TITLES.length, 'doppelte id');
for (const t of TITLES) {
  assert(t.title && t.type && t.label && t.desc && t.chars[0], `unvollständig: ${t.id}`);
  assert(Number.isInteger(t.year) && t.released >= 1986 && t.released <= 2026, `Jahr: ${t.id}`);
  assert(t.rt === null || (t.rt >= 0 && t.rt <= 100), `Wertung: ${t.id}`);
}
for (const u of Object.keys(UNIVERSES)) {
  const list = TITLES.filter(t => t.universe === u);
  list.reduce((a, b) => (assert(a.year <= b.year, `Reihenfolge: ${a.title} vor ${b.title}`), b));
  console.log(UNIVERSES[u], list.length);
}
console.log('ok', TITLES.length);
