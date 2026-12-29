import { TITLES, UNIVERSES, RT_DATE, SPOILERS, byStory, coverId } from './titles.js';
import { POSTERS } from './posters.js';
import { wave } from './draw.js';

const $ = id => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion:reduce)');
const smooth = () => (calm.matches ? 'auto' : 'smooth');

/* ---------- Speicher: nur dieser Browser ---------- */
const KEY = 'marvelTimeline';
let store = { seen: {}, stars: {}, filters: {} };
try { store = { ...store, ...JSON.parse(localStorage.getItem(KEY)) }; } catch { /* kein Speicher: läuft ohne weiter */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch { /* siehe oben */ } };

/* ---------- Zeichnen: macht draw.js im Hintergrund ---------- */
const GAP = 150, PAD = 90, TILE = 512;
const painter = new Worker(new URL('draw.js', import.meta.url), { type: 'module' }), waiting = new Map();
let jobs = 0;
painter.onmessage = ({ data: { id, image } }) => { waiting.get(id)(image); waiting.delete(id); };
const drawImage = job => new Promise(done => { waiting.set(++jobs, done); painter.postMessage({ ...job, id: jobs }); });

// Einen Abspann kann man aufheben, eine Handlung nicht
function warning(id) {
  if (!SPOILERS[id]) return '';
  const [where, hit] = SPOILERS[id], name = `„${TITLES.find(t => t.id === hit).title}“`;
  return `${where} kann ${name} spoilern. ${where.includes('Abspann') ? 'Heb dir das für danach auf.' : `Schau ${name} am besten vorher.`}`;
}

/* ---------- Ein Strom mit seinen Ästen ---------- */
let streams = [];
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

// Cover als Hintergrund statt <img>: ein runder Ausschnitt um jedes Bild wäre je eine Ebene mehr, und die bremsen jedes Bild beim Scrollen
function poster(t) {
  const p = el('div', 'poster', POSTERS[t.id] ? null : t.type);
  // Erst zeigen, wenn es fertig entpackt ist
  p.load = async () => {
    if (!POSTERS[t.id]) return;
    const i = new Image(); i.src = `posters/${POSTERS[t.id]}`;
    try { await i.decode(); } catch { p.textContent = t.type; return; }
    p.style.backgroundImage = `url("${i.src}")`;
  };
  return p;
}

function makeStream(titles, name, alone) {
  const root = el('section', 'stream'), years = el('nav', 'years'), scroller = el('div', 'scroller'), stage = el('div', 'stage wait');
  if (name) { const h = el('h2', '', name + ' '); h.append(el('small', '', `${titles.length} Titel`)); root.append(h); }
  years.setAttribute('aria-label', 'Zu einem Jahr springen');
  root.append(years, scroller); scroller.append(stage); $('streams').append(root);

  const H = Math.max(490, Math.min(820, innerHeight - (alone ? scroller.getBoundingClientRect().top + scrollY + 62 : 170))), mid = H / 2, ph = Math.max(96, Math.min(180, H * .23));
  const W = Math.max(scroller.clientWidth, titles.length * GAP + PAD + 130);
  stage.style.cssText = `width:${W}px;height:${H}px;--ph:${ph}px`;

  // Karte = Cover + höchstens zwei Titelzeilen + Infozeile
  const cardH = ph + 66, far = mid - cardH - 6, near = Math.max(62, far - 46);
  let lastLabel;
  const branches = titles.map((t, i) => {
    const up = i % 2 === 0, len = i % 4 < 2 ? far : near, x0 = PAD + i * GAP, x1 = x0 + 96;
    const b = { t, universe: t.universe, x0, y0: mid + wave(x0), x1, y1: mid + (up ? -len : len), seed: i * 977 + 5, glow: store.seen[t.id] ? 1 : .5 };
    const c = b.card = el('button', up ? 'card up' : 'card'); c.type = 'button';
    // Feste Plätze statt translate, aus demselben Grund
    c.style.left = x1 - 78 + 'px'; if (up) c.style.bottom = H - b.y1 - 6 + 'px'; else c.style.top = b.y1 - 6 + 'px';
    b.info = el('span'); c.toggleAttribute('data-warn', t.id in SPOILERS);
    // Oben steht der Text über dem Cover, damit das Cover am Ast hängt
    const p = poster(t), name = el('b', t.title.length > 30 ? 'long' : '', t.title); b.load = p.load;
    up ? c.append(name, b.info, p) : c.append(p, name, b.info);
    c.onclick = () => open(t.id);
    // Tastatur: Karte in Sicht holen, ohne beim Anklicken zu springen
    c.onfocus = () => { if (c.matches(':focus-visible')) scroller.scrollTo({ left: x1 - scroller.clientWidth / 2, behavior: smooth() }); };
    stage.append(c);
    const short = yearShort(t);
    if (short && short !== lastLabel) {
      const y = el('div', 'year', short); y.style.left = x0 + 'px'; y.style.top = b.y0 + 'px'; stage.append(y);
      const j = el('button', '', short); j.type = 'button'; j.onclick = () => scroller.scrollTo({ left: x0 - 40, behavior: smooth() });
      years.append(j); b.jump = j; lastLabel = short;
    }
    return b;
  });

  // Immer nur ein Stück in Arbeit, das nächste zur Bildmitte zuerst. Veraltete bleiben stehen, bis das neue da ist
  const off = new AbortController(), tiles = Array(Math.ceil(W / TILE)).fill(null), stale = new Set();
  // 110px Rand: so weit ragen die Blitze seitlich höchstens hinaus
  const touches = (b, i) => b.x1 + 110 > i * TILE && b.x0 - 110 < (i + 1) * TILE;
  let lo = 0, hi = -1, busy;
  // Strom, Jahre und Cover erscheinen zusammen. Hängt das Netz, kommen fehlende Cover nach
  const covers = [];
  const reveal = async () => {
    if (!stage.classList.contains('wait') || hi < 0) return;
    const l = scroller.scrollLeft, r = l + scroller.clientWidth;
    if (tiles.some((c, i) => !c && (i + 1) * TILE > l && i * TILE < r)) return;
    await Promise.race([Promise.all(covers), new Promise(r => setTimeout(r, 1500))]);
    stage.offsetWidth; // sonst springt das zuletzt eingesetzte Stück ohne Einblenden rein
    stage.classList.remove('wait');
  };
  const work = async () => {
    if (busy) return;
    const at = (scroller.scrollLeft + scroller.clientWidth / 2) / TILE - .5; let i = -1;
    for (let k = lo; k <= hi; k++) if ((!tiles[k] || stale.has(k)) && (i < 0 || Math.abs(k - at) < Math.abs(i - at))) i = k;
    if (i < 0) return;
    busy = true; stale.delete(i);
    const from = i * TILE, w = Math.min(TILE, W - from);
    const image = await drawImage({
      universe: alone ? 'mcu' : titles[0].universe, mid, from, w, H, dpr: Math.min(2, devicePixelRatio || 1),
      branches: branches.filter(b => touches(b, i)).map(({ universe, x0, y0, x1, y1, seed, glow }) => ({ universe, x0, y0, x1, y1, seed, glow })),
    });
    busy = false;
    if (off.signal.aborted) return image.close();
    if (i < lo - 1 || i > hi + 1) image.close();
    else {
      const old = tiles[i], c = tiles[i] = el('canvas'); c.setAttribute('aria-hidden', 'true');
      c.style.cssText = `left:${from}px;width:${w}px;height:${H}px`; c.width = image.width; c.height = image.height;
      c.getContext('bitmaprenderer').transferFromImageBitmap(image);
      old ? old.after(c) : stage.prepend(c);
      if (old && calm.matches) old.remove();
      else if (old) { c.animate({ opacity: [0, 1] }, 500); old.animate({ opacity: [1, 0] }, { delay: 500, duration: 300 }).onfinish = () => old.remove(); }
    }
    reveal(); work();
  };
  let current, follow;
  const paint = () => {
    const l = scroller.scrollLeft, r = l + scroller.clientWidth, box = root.getBoundingClientRect(), near = box.bottom > -600 && box.top < innerHeight + 600;
    lo = Math.max(0, Math.floor((l - 1000) / TILE)); hi = near ? Math.min(tiles.length - 1, Math.floor((r + 1000) / TILE)) : -1;
    if (near) branches.forEach(b => { if (b.load && b.x1 > l - 1200 && b.x1 < r + 1200) { const p = b.load(); if (b.x1 > l - 80 && b.x1 < r + 80) covers.push(p); b.load = null; } });
    // Erst eine Kachel später wegwerfen als holen, sonst wird am Rand ständig neu gezeichnet
    tiles.forEach((c, i) => { if (c && (i < lo - 1 || i > hi + 1)) { c.width = 0; c.remove(); tiles[i] = null; } });
    work();
    const b = branches.findLast(b => b.jump && b.x0 <= l + 60) || branches.find(b => b.jump);
    if (b && b.jump !== current) {
      current?.removeAttribute('aria-current'); current = b.jump; current.setAttribute('aria-current', 'true');
      // Leiste erst nachrücken, wenn das Scrollen pausiert: zwei Bewegungen zugleich ruckeln am Handy
      clearTimeout(follow); follow = setTimeout(() => years.scrollTo({ left: current.offsetLeft - years.clientWidth / 2, behavior: smooth() }), 150);
    }
  };
  let queued; const queue = () => { if (!queued) queued = requestAnimationFrame(() => { queued = 0; paint(); }); };
  scroller.addEventListener('scroll', queue, { passive: true });

  // Maus: ziehen, und bei nur einem Strom auch mit dem Rad seitlich
  let drag = null;
  scroller.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && e.button === 0) drag = { x: e.clientX, l: scroller.scrollLeft, moved: false }; });
  const move = e => { if (!drag) return; const d = e.clientX - drag.x; if (Math.abs(d) > 5) { drag.moved = true; scroller.classList.add('drag'); } if (drag.moved) scroller.scrollLeft = drag.l - d; };
  const end = () => { if (drag?.moved) { const stop = e => { e.stopPropagation(); e.preventDefault(); }; scroller.addEventListener('click', stop, { capture: true, once: true }); setTimeout(() => scroller.removeEventListener('click', stop, true)); } drag = null; scroller.classList.remove('drag'); };
  addEventListener('pointermove', move, { signal: off.signal }); addEventListener('pointerup', end, { signal: off.signal }); addEventListener('pointercancel', end, { signal: off.signal });
  let aim = null, pos, last, speed;
  const glide = () => {
    if (aim == null) return;
    // Gedämpfte Feder: behält ihren Schwung von Raste zu Raste. Nach einem Hänger läuft sie weiter, statt zu springen
    const now = performance.now(), dt = Math.min(.034, (now - last) / 1000), w = 13, d = pos - aim, k = (speed + w * d) * dt, e = Math.exp(-w * dt); last = now;
    pos = aim + (d + k) * e; speed = (speed - w * k) * e;
    if (Math.abs(aim - pos) < .5 && Math.abs(speed) < 20) { pos = aim; aim = null; } else requestAnimationFrame(glide);
    scroller.scrollLeft = pos;
  };
  addEventListener('pointerdown', () => { aim = null; }, { signal: off.signal });
  if (alone) scroller.addEventListener('wheel', e => {
    if (Math.abs(e.deltaY) <= Math.abs(e.deltaX) || e.ctrlKey || e.shiftKey) return;
    const max = scroller.scrollWidth - scroller.clientWidth, atEnd = e.deltaY > 0 ? scroller.scrollLeft >= max - 1 : scroller.scrollLeft <= 0;
    if (atEnd) return;
    e.preventDefault();
    const d = e.deltaMode ? e.deltaY * 40 : e.deltaY;
    // Touchpads liefern schon weiche kleine Schritte, nur Mausräder springen
    if (calm.matches || Math.abs(d) < 40) { aim = null; scroller.scrollLeft += d; return; }
    if (aim == null) { pos = scroller.scrollLeft; speed = 0; last = performance.now(); requestAnimationFrame(glide); }
    aim = Math.max(0, Math.min(max, (aim ?? pos) + d));
  }, { passive: false });

  const label = b => {
    const seen = store.seen[b.t.id], stars = store.stars[b.t.id];
    b.card.toggleAttribute('data-seen', !!seen);
    b.info.textContent = [alone && b.t.universe !== 'mcu' ? UNIVERSES[b.t.universe] : b.t.type, stars ? '★'.repeat(stars) : b.t.rt != null && `RT ${b.t.rt} %`].filter(Boolean).join(', ');
    b.card.setAttribute('aria-label', `${b.t.title}, ${b.t.type}, ${b.t.label}${seen ? ', gesehen' : ''}${b.t.id in SPOILERS ? ', Spoiler-Warnung' : ''}${stars ? `, ${stars} Sterne` : ''}`);
  };
  branches.forEach(label);

  return {
    root, paint, queue, titles,
    destroy: () => { off.abort(); clearTimeout(follow); },
    update(id) {
      const b = branches.find(b => b.t.id === id); if (!b) return;
      label(b);
      const glow = store.seen[id] ? 1 : .5; if (glow === b.glow) return;
      b.glow = glow; tiles.forEach((c, i) => { if (c && touches(b, i)) stale.add(i); }); work();
    },
    mark(id) { branches.forEach(b => b.card.toggleAttribute('data-next', b.t.id === id)); },
    show(id, focus) {
      const b = branches.find(b => b.t.id === id); if (!b) return;
      scroller.scrollTo({ left: b.x1 - scroller.clientWidth / 2, behavior: smooth() });
      if (!alone) root.scrollIntoView({ block: 'nearest', behavior: smooth() });
      if (focus) b.card.focus({ preventScroll: true });
    },
  };
}

// Kurzes Jahr für den Strom. Ohne festes Jahr (Loki, What If...?) bleibt der Strom dort leer
function yearShort(t) {
  if (t.year < 0) return `${-t.year} v. Chr.`;
  return /außerhalb|ohne Jahr|Zeitreise/.test(t.label) ? '' : String(t.year);
}

/* ---------- Filter ---------- */
const form = $('filters');
const counts = {};
TITLES.forEach(t => t.chars.forEach(c => { counts[c] = (counts[c] || 0) + 1; }));
for (const [k, v] of Object.entries(store.filters)) {
  const f = form.elements[k]; if (!f || (k === 'who' && !(counts[v] > 1))) continue;
  f.value = v;
}

// Figuren-Liste: die Marke folgt Maus und Tastatur und kehrt sonst zur Auswahl zurück
const who = form.elements.who, pick = $('pick'), panel = $('panel'), find = $('find'), mark = $('mark');
const face = c => { const i = el('img'); i.alt = ''; i.src = `posters/${POSTERS[coverId(c)]}`; return i; };
const people = ['', ...Object.keys(counts).filter(c => counts[c] > 1).sort((a, b) => a.localeCompare(b, 'de'))].map(c => {
  const b = el('button'); b.type = 'button'; b.value = c;
  b.append(el('span', '', c || 'Alle Figuren'), el('small', '', c ? counts[c] : TITLES.length));
  b.onclick = () => { who.value = c; panel.hidePopover(); pick.focus(); render(); };
  $('whoList').append(b); return b;
});
// Cover erst beim ersten Öffnen holen, von oben nach unten
panel.addEventListener('beforetoggle', () => people.forEach(b => { if (b.value) { const i = face(b.value); i.fetchPriority = 'low'; b.prepend(i); } }), { once: true });
const chosen = () => people.find(b => b.value === who.value), shown = () => people.filter(b => !b.hidden);
function markAt(b) {
  mark.hidden = !b; people.forEach(p => p.classList.toggle('at', p === b));
  if (b) { mark.style.top = b.offsetTop + 'px'; mark.style.height = b.offsetHeight + 'px'; }
}
find.oninput = () => {
  const q = find.value.trim().toLowerCase();
  people.forEach(b => { b.hidden = !b.value.toLowerCase().includes(q); });
  $('none').hidden = shown().length > 0; markAt(q ? shown()[0] : chosen());
};
$('whoList').addEventListener('pointerover', e => { const b = e.target.closest('button'); if (b) markAt(b); });
$('whoList').addEventListener('pointerleave', () => find.oninput());
$('whoList').addEventListener('focusin', e => markAt(e.target));
panel.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target === find) { e.preventDefault(); shown()[0]?.click(); }
  const d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (!d) return;
  e.preventDefault();
  const s = shown(), i = s.indexOf(document.activeElement) + d; (i < 0 ? find : s[Math.min(i, s.length - 1)])?.focus();
});
panel.addEventListener('beforetoggle', e => {
  if (e.newState !== 'open') return;
  const r = pick.getBoundingClientRect(), w = document.documentElement.clientWidth;
  panel.style.top = r.bottom + 6 + 'px'; panel.style.left = Math.max(12, Math.min(r.left, w - 372)) + 'px';
  panel.style.maxHeight = Math.max(260, Math.min(560, innerHeight - r.bottom - 18)) + 'px';
});
panel.addEventListener('toggle', e => {
  if (e.newState !== 'open') return;
  find.value = ''; find.oninput(); chosen().scrollIntoView({ block: 'nearest' });
  if (matchMedia('(hover:hover)').matches) find.focus(); // am Handy ginge sonst gleich die Tastatur auf
});

function showChoice() {
  const c = who.value;
  pick.toggleAttribute('data-on', !!c);
  pick.replaceChildren(...(c ? [face(c)] : []), el('span', c ? 'sr' : 'soft', 'Figur: '), c || 'Alle', el('i'));
  people.forEach(b => b.setAttribute('aria-pressed', b.value === c));
  form.querySelectorAll('fieldset').forEach(f => { const l = f.querySelector('input:checked').parentElement; f.style.setProperty('--x', l.offsetLeft + 'px'); f.style.setProperty('--w', l.offsetWidth + 'px'); });
}
document.fonts.ready.then(showChoice);

let list = [];
function render(keep) {
  const f = Object.fromEntries(new FormData(form));
  f.view ??= form.elements.view.value;
  store.filters = f; save();
  $('viewSet').disabled = f.world === 'mcu'; showChoice();
  list = TITLES.filter(t => (f.kind === 'all' || (f.kind === 'series') === t.isSeries) && (f.world === 'all' || (f.world === 'mcu') === (t.universe === 'mcu')) && (!f.who || t.chars.includes(f.who)));
  streams.forEach(s => s.destroy()); $('streams').replaceChildren();
  if (!list.length) { streams = []; $('streams').append(el('p', 'empty', 'Dazu gibt es keinen Titel. Stell einen Filter zurück.')); }
  else if (f.world !== 'mcu' && f.view === 'split') {
    streams = Object.entries(UNIVERSES).map(([u, name]) => [list.filter(t => t.universe === u), name]).filter(([l]) => l.length).map(([l, name]) => makeStream(l, name, false));
  } else { list.sort(byStory); streams = [makeStream(list, '', true)]; }
  streams.forEach(s => s.paint());
  status();
  if (keep) streams.forEach(s => s.show(keep));
}

function status() {
  const seen = list.filter(t => store.seen[t.id]).length, next = list.find(t => !store.seen[t.id]);
  $('progress').textContent = `${seen} von ${list.length} gesehen`;
  $('next').hidden = !next;
  if (next) { $('next').textContent = `Als Nächstes: ${next.title}`; $('next').onclick = () => streams.forEach(s => s.show(next.id, true)); }
  streams.forEach(s => s.mark(next?.id));
}
form.addEventListener('change', () => render());
form.addEventListener('submit', e => e.preventDefault());

/* ---------- Details ---------- */
const dlg = $('detail');
let openId;
const change = () => { save(); streams.forEach(s => s.update(openId)); status(); fill(); };
function fill() {
  const i = list.findIndex(t => t.id === openId), t = list[i];
  const cover = poster(t); cover.load(); $('dPoster').replaceChildren(cover);
  $('dTitle').textContent = t.title;
  $('dMeta').textContent = `${t.type}, ${t.universe === 'mcu' ? 'MCU' : `Nicht-MCU (${UNIVERSES[t.universe]})`}. Spielt: ${t.label}. Erschienen: ${t.released}.`;
  $('dDesc').textContent = t.desc;
  $('dWarn').hidden = !SPOILERS[t.id]; $('dWarnText').textContent = warning(t.id);
  $('dRt').textContent = t.rt == null ? 'Rotten Tomatoes: keine Wertung' : `Rotten Tomatoes: ${t.rt} %`;
  $('dChars').replaceChildren(...t.chars.filter(c => counts[c] > 1).map(c => { const b = el('button', '', `Alles mit ${c}`); b.type = 'button'; b.onclick = () => { form.elements.who.value = c; form.elements.kind.value = 'all'; form.elements.world.value = 'all'; dlg.close(); render(t.id); }; return b; }));
  $('dSeen').checked = !!store.seen[t.id];
  const n = store.stars[t.id] || 0;
  [...$('dStars').querySelectorAll('button')].forEach((b, k) => { b.classList.toggle('on', k < n); b.setAttribute('aria-pressed', k + 1 === n); });
  $('dPrev').disabled = i === 0; $('dNext').disabled = i === list.length - 1;
}
function open(id) { openId = id; fill(); if (!dlg.open) dlg.showModal(); }
for (let n = 1; n <= 5; n++) {
  const b = el('button', '', '★'); b.type = 'button'; b.setAttribute('aria-label', `${n} ${n === 1 ? 'Stern' : 'Sterne'}`);
  // Wer bewertet, hat es gesehen. Nochmal auf denselben Stern nimmt die Wertung zurück
  b.onclick = () => { if (store.stars[openId] === n) delete store.stars[openId]; else { store.stars[openId] = n; store.seen[openId] = 1; } change(); };
  $('dStars').append(b);
}
$('dSeen').onchange = e => { if (e.target.checked) store.seen[openId] = 1; else delete store.seen[openId]; change(); };
const step = d => { open(list[list.findIndex(t => t.id === openId) + d].id); streams.forEach(s => s.show(openId)); };
$('dPrev').onclick = () => step(-1); $('dNext').onclick = () => step(1);
$('dClose').onclick = () => dlg.close();
dlg.addEventListener('click', e => { if (e.target === dlg) { const r = dlg.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dlg.close(); } });

/* ---------- Start ---------- */
$('rtDate').textContent = RT_DATE;
addEventListener('scroll', () => streams.forEach(s => s.queue()), { passive: true });
let size = innerWidth + 'x' + innerHeight, timer;
addEventListener('resize', () => { clearTimeout(timer); timer = setTimeout(() => {
  // Handys ändern beim Scrollen nur die Höhe (Adressleiste): dafür nicht neu aufbauen
  const [w, h] = size.split('x').map(Number); if (w === innerWidth && Math.abs(h - innerHeight) < 140) return;
  size = innerWidth + 'x' + innerHeight; render();
}, 200); });
render();
