// Holt fehlende Cover von TMDB nach posters/ und schreibt posters.js
// Aufruf: node --env-file=.env fetchPosters.mjs
import { mkdir, readdir, writeFile } from 'node:fs/promises';
import { TITLES } from './titles.js';

const key = process.env.TMDB_KEY?.trim();
if (!key) { console.error('TMDB_KEY fehlt in .env'); process.exit(1); }
// TMDB gibt zwei Arten von Schlüsseln aus: kurzer API-Key (Parameter) oder langes Token (Header)
const isToken = key.length > 40;
const api = async (path, params = {}) => {
  const url = new URL('https://api.themoviedb.org/3' + path);
  Object.entries({ language: 'en-US', ...params, ...(isToken ? {} : { api_key: key }) }).forEach(([k, v]) => url.searchParams.set(k, v));
  const r = await fetch(url, { headers: isToken ? { Authorization: `Bearer ${key}` } : {}, signal: AbortSignal.timeout(20000) });
  if (!r.ok) throw new Error(`TMDB ${r.status} bei ${path}`); // nie die URL ausgeben, darin steht der Schlüssel
  return r.json();
};

const plain = s => s.toLowerCase().replace(/^marvel('s| studios'?| one-shot:?)?\s+/, '').replace(/[^a-z0-9]/g, '');
const pick = (results, name, year, nameKey, dateKey) => {
  const near = results.filter(r => r.poster_path && (!year || Math.abs(+(r[dateKey] || '0').slice(0, 4) - year) <= 1));
  return near.find(r => plain(r[nameKey]) === plain(name));
};

async function find(t) {
  if (t.isSeries) {
    const [, show, n] = t.title.match(/^(.*?)(?:: Season (\d+))?$/), season = +(n || 1);
    const { results } = await api('/search/tv', { query: show });
    const hit = pick(results, show, season === 1 ? t.released : 0, 'name', 'first_air_date');
    if (!hit) return null;
    const s = await api(`/tv/${hit.id}/season/${season}`).catch(() => null);
    return { path: s?.poster_path || hit.poster_path, match: `${hit.name} S${season}${s?.poster_path ? '' : ' (Serien-Cover)'}, ${hit.first_air_date}` };
  }
  const name = t.title.replace(' (One-Shot)', '');
  const { results } = await api('/search/movie', { query: name });
  const hit = pick(results, name, t.released, 'title', 'release_date');
  return hit && { path: hit.poster_path, match: `${hit.title}, ${hit.release_date}` };
}

await mkdir('posters', { recursive: true });
const have = new Set((await readdir('posters')).filter(f => f.endsWith('.jpg')).map(f => f.slice(0, -4)));
const todo = TITLES.filter(t => !have.has(t.id)), missing = [];
await Promise.all(Array.from({ length: 6 }, async () => {
  for (let t; (t = todo.shift());) {
    try {
      const hit = await find(t);
      if (!hit) { missing.push(t.title); continue; }
      const r = await fetch(`https://image.tmdb.org/t/p/w342${hit.path}`, { signal: AbortSignal.timeout(20000) });
      if (!r.ok || !r.headers.get('content-type')?.startsWith('image/jpeg')) throw new Error(`Bild ${r.status}`);
      await writeFile(`posters/${t.id}.jpg`, Buffer.from(await r.arrayBuffer()));
      have.add(t.id); console.log(`${t.title} (${t.released}) <- ${hit.match}`);
    } catch (e) { missing.push(`${t.title}: ${e.message}`); }
  }
}));
await writeFile('posters.js', `export const POSTERS = ${JSON.stringify(TITLES.map(t => t.id).filter(id => have.has(id)), null, 1)};\n`);
console.log(`\n${have.size} von ${TITLES.length} Covern da`);
if (missing.length) console.log('Fehlt:\n' + missing.join('\n'));
