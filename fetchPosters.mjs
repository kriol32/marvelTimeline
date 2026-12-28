// Holt fehlende Cover nach posters/ und schreibt posters.js: Filme von Wikipedia, Serien von TVmaze
// Aufruf: node fetchPosters.mjs (ohne Schlüssel). Ein falsches Cover löschen und neu laufen lassen.
import { mkdir, readdir, writeFile } from 'node:fs/promises';
import { TITLES } from './titles.js';

const wait = ms => new Promise(r => setTimeout(r, ms));
const get = async url => {
  for (let i = 0; i < 5; i++) {
    const r = await fetch(url, { headers: { 'User-Agent': 'marvelTimeline-covers/1.0' }, signal: AbortSignal.timeout(30000) });
    if (r.status === 429) { await wait(5000); continue; }
    if (!r.ok) throw new Error(`${r.status} bei ${url}`);
    return r;
  }
  throw new Error(`zu viele Anfragen bei ${url}`);
};
const json = async url => (await get(url)).json();

const EXT = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' };
await mkdir('posters', { recursive: true });
const files = Object.fromEntries((await readdir('posters')).map(f => [f.replace(/\.\w+$/, ''), f]));
const todo = TITLES.filter(t => !files[t.id]), missing = [];
async function store(t, url, from) {
  try {
    const r = await get(url), ext = EXT[r.headers.get('content-type')?.split(';')[0]];
    if (!ext) throw new Error('kein Bild');
    await writeFile(`posters/${t.id}.${ext}`, Buffer.from(await r.arrayBuffer()));
    files[t.id] = `${t.id}.${ext}`; console.log(`${t.title} (${t.released}) <- ${from}`);
  } catch (e) { missing.push(`${t.title}: ${e.message}`); }
}

/* Wikipedia: Seitentitel der Reihe nach probieren, nur Hochformat, sonst kommen Logos */
const names = t => { const n = t.title.replace(' (One-Shot)', ''); return [`${n} (${t.released} film)`, `${n} (film)`, n]; };
async function wikipedia() {
  const films = todo.filter(t => !t.isSeries), all = [...new Set(films.flatMap(names))], pages = {};
  for (let i = 0; i < all.length; i += 40) {
    const part = all.slice(i, i + 40);
    const { query } = await json('https://en.wikipedia.org/w/api.php?' + new URLSearchParams({ action: 'query', format: 'json', formatversion: 2, prop: 'pageimages', piprop: 'original', pilicense: 'any', pilimit: 50, redirects: 1, titles: part.join('|') }));
    const to = Object.fromEntries([...(query.normalized || []), ...(query.redirects || [])].map(r => [r.from, r.to]));
    for (const name of part) { let p = name; for (let k = 0; k < 4 && to[p]; k++) p = to[p]; pages[name] = query.pages.find(x => x.title === p); }
  }
  for (const t of films) {
    const p = names(t).map(n => pages[n]).find(p => p?.original?.height > p?.original?.width * 1.2);
    if (p) { await store(t, p.original.source, `Wikipedia: ${p.title}, ${p.original.width}x${p.original.height}`); await wait(150); } else missing.push(t.title);
  }
}

/* TVmaze: Cover der Staffel, sonst das der Serie. Erlaubt sind 20 Anfragen in 10 Sekunden */
const plain = s => s.toLowerCase().replace(/^marvel('s| studios'?)?\s+/, '').replace(/[^a-z0-9]/g, '');
const showOf = t => t.title.replace(/: Season \d+$/, '');
async function tvmaze() {
  const shows = Map.groupBy(todo.filter(t => t.isSeries), showOf);
  for (const [name, list] of shows) {
    try {
      // Startjahr der ganzen Serie prüfen: es gibt mehrere Serien namens "Runaways"
      const start = Math.min(...TITLES.filter(t => t.isSeries && showOf(t) === name).map(t => t.released));
      const found = await json('https://api.tvmaze.com/search/shows?q=' + encodeURIComponent(name)); await wait(600);
      const show = found.map(x => x.show).find(s => plain(s.name) === plain(name) && Math.abs(parseInt(s.premiered) - start) <= 1);
      if (!show) { missing.push(...list.map(t => t.title)); continue; }
      const seasons = await json(`https://api.tvmaze.com/shows/${show.id}/seasons`); await wait(600);
      for (const t of list) {
        const n = +(t.title.match(/Season (\d+)$/)?.[1] || 1), season = seasons.find(s => s.number === n)?.image, image = season || show.image;
        if (image) await store(t, image.original, `TVmaze: ${show.name} (${show.premiered}), ${season ? 'Staffel ' + n : 'nur Serien-Cover'}`); else missing.push(t.title);
      }
    } catch (e) { missing.push(`${name}: ${e.message}`); }
  }
}

await Promise.all([wikipedia(), tvmaze()]);
const have = Object.fromEntries(TITLES.filter(t => files[t.id]).map(t => [t.id, files[t.id]]));
await writeFile('posters.js', `export const POSTERS = ${JSON.stringify(have, null, 1)};\n`);
console.log(`\n${Object.keys(have).length} von ${TITLES.length} Covern da`);
if (missing.length) console.log('Fehlt:\n' + missing.join('\n'));
