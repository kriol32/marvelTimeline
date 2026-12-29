// Zeichnet den Strom in einem Worker: auf der Seite selbst würde jeder Strich das Scrollen bremsen
const COLORS = {
  mcu: ['120,190,255', '190,150,255', '225,240,255', '255,140,215'],
  xmen: ['255,205,80', '255,170,60', '255,240,190', '120,170,255'],
  spider: ['255,90,100', '255,130,150', '255,225,225', '110,150,255'],
  sony: ['110,235,170', '160,255,210', '225,255,240', '120,170,255'],
  other: ['255,150,80', '255,110,90', '255,230,205', '200,140,255'],
};
let seed;
const rnd = () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const wob = a => (rnd() + rnd() - 1) * a;
export const wave = x => Math.sin(x / 310) * 16 + Math.sin(x / 127) * 6;

function bolt(g, cols, x, y, a, len, w, alpha) {
  g.lineWidth = w; g.strokeStyle = `rgba(${cols[rnd() * 4 | 0]},${alpha})`; g.beginPath(); g.moveTo(x, y);
  for (let i = 0; i < len; i++) {
    a += wob(.75); x += Math.cos(a) * 7; y += Math.sin(a) * 7; g.lineTo(x, y);
    if (len > 4 && rnd() < .2) { g.stroke(); bolt(g, cols, x, y, a + wob(1.5), len * .55 | 0, w * .7, alpha * .85); g.lineWidth = w; g.beginPath(); g.moveTo(x, y); }
  }
  g.stroke();
}

function drawBranch(g, b) {
  seed = b.seed;
  const cols = COLORS[b.universe], k = b.glow, { x0, y0, x1, y1 } = b, dir = Math.sign(y1 - y0);
  const at = (t, o) => { const u = 1 - t, cx = x0 + (x1 - x0) * .75, cy = y0 + dir * 18; return [u * u * x0 + 2 * u * t * cx + t * t * x1 + o * u, u * u * y0 + 2 * u * t * cy + t * t * y1 + o * u * .6]; };
  for (const [w, a] of [[26, .1], [12, .18]]) { g.lineWidth = w; g.strokeStyle = `rgba(${cols[0]},${a * k})`; g.beginPath(); for (let t = 0; t <= 1; t += .1) g.lineTo(...at(t, 0)); g.stroke(); }
  for (let j = 0; j < 24; j++) {
    const o = wob(26), ph = rnd() * 6, am = 1 + rnd() * 4, end = .75 + rnd() * .25;
    g.lineWidth = .5 + rnd() * 1.5; g.strokeStyle = `rgba(${cols[rnd() * 4 | 0]},${.42 * k})`; g.beginPath();
    for (let t = 0; t <= end; t += .04) { const [x, y] = at(t, o); g.lineTo(x + Math.sin(t * 17 + ph) * am, y + Math.cos(t * 13 + ph) * am + wob(1.4)); }
    g.stroke();
  }
  for (let j = 0; j < 12; j++) { const [x, y] = at(.45 + rnd() * .55, 0); bolt(g, cols, x, y, dir * (1.1 + wob(1.4)), 7 + rnd() * 7 | 0, 1.3, .65 * k); }
}

function drawTrunk(g, cols, mid, from, to) {
  seed = 42;
  const line = (step, f) => { g.beginPath(); for (let x = Math.floor(from / step) * step - step; x <= to + step; x += step) g.lineTo(x, f(x)); g.stroke(); };
  for (const [w, a] of [[84, .05], [52, .09], [30, .2], [15, .4]]) { g.lineWidth = w; g.strokeStyle = `rgba(${cols[0]},${a})`; line(16, x => mid + wave(x)); }
  for (let j = 0; j < 60; j++) {
    const o = wob(40), p = rnd() * 6, f = 60 + rnd() * 120, am = 3 + rnd() * 10;
    g.lineWidth = .6 + rnd() * 1.8; g.strokeStyle = `rgba(${cols[rnd() * 4 | 0]},.32)`;
    line(10, x => mid + wave(x) + o * (.6 + .4 * Math.sin(x / 210 + p)) + Math.sin(x / f + p) * am);
  }
}

// app.js holt sich von hier nur wave, gezeichnet wird ausschließlich im Worker
if (typeof document === 'undefined') onmessage = ({ data: { id, universe, mid, from, w, H, dpr, branches } }) => {
  const c = new OffscreenCanvas(w * dpr, H * dpr);
  // willReadFrequently zeichnet ohne Grafikkarte: die braucht das Scrollen selbst
  const g = c.getContext('2d', { willReadFrequently: true });
  g.setTransform(dpr, 0, 0, dpr, -from * dpr, 0); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
  branches.forEach(b => drawBranch(g, b));
  drawTrunk(g, COLORS[universe], mid, from, from + w);
  const image = c.transferToImageBitmap();
  postMessage({ id, image }, [image]);
};
