// Edukasi Jaka: Ya'juj Ma'juj & tembok Dzulqarnain. Sumber: Al-Kahfi 93-98 + hadis Bukhari-Muslim.
// LOCK SOLID: kaki Jaka sole persis di permukaan jalan y=0.08; semua objek berjarak, tidak tembus.
export const FPS = 30, TOTAL = 2100, DECK = 0.08;
export const SHOTS = [{ id: 'glide', a: 0, b: 2099, light: 'pagi' }];
export const shotAt = () => SHOTS[0];
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const smooth = (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); };
const lerp = (a, b, t) => a + (b - a) * t;
const lerp3 = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
const ramp = (f, a, b) => clamp((f - a) / (b - a));

export const LIGHTS = {
  pagi: { az: 55, el: 34, sky: '#d8e8f8', ground: '#5a6a4a', hemi: 1.3, sun: '#ffe3b0', sunI: 2.8, fog: '#cfe0ee', fogNear: 55, fogFar: 480,
    skyTop: '#4a86c8', skyHor: '#ffd9a0', sunDisc: '#fff3d0', sunSize: 0.0035, sat: 1.1, gain: '#fff4e6', waterDeep: '#2c6c8c', waterShal: '#5aaec4',
    glint: '#ffe2a8', vig: 0.2, shadowExt: 16 },
};
export const lightFor = () => ({ ...LIGHTS.pagi });

const KEYS = [
  { f: 0,    pos: [1.2, 2.4, 11.5], look: [-0.5, 2.2, -3.0], fov: 46 },
  { f: 200,  pos: [0.2, 2.0, 9.8],  look: [-1.2, 1.5, 1.0],  fov: 44 },
  { f: 430,  pos: [3.4, 3.2, 9.0],  look: [0, 3.2, -7.2],    fov: 46 },
  { f: 700,  pos: [2.4, 2.6, 8.2],  look: [-0.8, 1.8, 0],    fov: 44 },
  { f: 950,  pos: [4.2, 2.8, 5.6],  look: [0.8, 2.8, -6.4],  fov: 44 },
  { f: 1200, pos: [5.6, 2.4, 4.2],  look: [3.2, 1.2, -2.6],  fov: 42 },
  { f: 1420, pos: [3.0, 3.8, 6.4],  look: [0, 3.8, -7.0],    fov: 44 },
  { f: 1640, pos: [0.8, 2.8, 10.6], look: [-0.4, 2.4, -3.0], fov: 46 },
  { f: 1860, pos: [0.0, 2.3, 11.0], look: [-1.0, 1.8, 0],    fov: 45 },
  { f: 2099, pos: [2.0, 3.6, 14.5], look: [0, 2.6, -3.5],    fov: 48 },
];
export const camAt = (f) => {
  let c;
  if (f <= KEYS[0].f) c = { ...KEYS[0] };
  else if (f >= KEYS[KEYS.length - 1].f) c = { ...KEYS[KEYS.length - 1] };
  else for (let i = 0; i < KEYS.length - 1; i++) if (f >= KEYS[i].f && f <= KEYS[i + 1].f) {
    const t = smooth((f - KEYS[i].f) / (KEYS[i + 1].f - KEYS[i].f)), a = KEYS[i], b = KEYS[i + 1];
    c = { pos: lerp3(a.pos, b.pos, t), look: lerp3(a.look, b.look, t), fov: lerp(a.fov, b.fov, t), roll: 0 };
  }
  c.shadowAt = [0, 1.5, -2];
  return c;
};
export const dofAt = () => ({ focus: 6.5, cinf: 4, near: 1 });
export const worldAt = () => ({});

const blinkAt = (f, seed) => { const per = 42 + (seed * 17) % 31, ph = (f + seed * 13) % per; return ph < 2 ? 0.5 : ph < 4 ? 1 : 0; };
const q = (x, n = 2) => Math.round(x * 10 ** n) / 10 ** n;

export const actorsAt = (f, T) => {
  const out = [];
  const idle = Math.sin(f * 0.07) * 0.006;
  let jo = { expr: 'wow', blink: blinkAt(f, 3), look: 0.5, L: 'hang', R: 'point', bob: q(idle, 3) };
  if (f >= 430 && f < 950) jo = { ...jo, R: 'up', look: 0.7 };
  else if (f >= 950 && f < 1420) jo = { ...jo, R: 'palm', look: 0.8, expr: 'think' };
  else if (f >= 1640 && f < 1960) jo = { ...jo, R: 'point', look: 0.4 };
  else if (f >= 1960) jo = { ...jo, expr: 'smile', R: 'wave', wv: q(f * 0.35, 1), look: 0 };
  out.push({ key: 'jaka' + JSON.stringify(jo), draw: (p) => T.jakaFront(p, jo), x: -1.25, y: 0.08, z: 3.4, s: 1.12, ground: 0.08 });
  return out;
};

export const fxAt = (f, T) => {
  const out = [];
  const FX = (kind, pos, s, opts = {}) => out.push({ key: kind + JSON.stringify(opts), draw: (p) => T.fxCard(p, kind, opts), x: pos[0], y: pos[1], z: pos[2], s, blob: false, shadow: false, order: 5 });
  if (f >= 620 && f < 900) FX('tag', [0.7, 1.7, 0.8], 0.85, { text: "Ya'juj Ma'juj", t: q(ramp(f, 620, 660) * (1 - ramp(f, 855, 900))) });
  if (f >= 1760 && f < 1980) FX('tag', [0.9, 1.9, 1.0], 0.8, { text: 'lingkaran jari', t: q(ramp(f, 1760, 1800) * (1 - ramp(f, 1935, 1980))) });
  if (f >= 1980) FX('tag', [0, 4.4, -1.0], 1.15, { text: 'tidak selamanya', t: q(ramp(f, 1980, 2030)) });
  return out;
};
