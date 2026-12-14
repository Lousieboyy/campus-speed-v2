// The UTeM main gate as one full-bleed picture, by night or by day. Painted from scratch on a
// sheet where the gate spans x 18..935 and the ground line sits at y 352, then read
// as characters by the HD renderer. Scenery runs past the sheet to fill any width.
import { clamp, drawBox, pick, theme } from './engine';
import { createHdRenderer } from './hd';

const GROUND = 352;
const FLOOR = 476;
const LED = { x: 443, y: 169, w: 114, h: 70 };

export const seeded = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };

export const glow = (g, x, y, r, color, alpha) => {
  const f = g.createRadialGradient(x, y, 0, x, y, r);
  f.addColorStop(0, `rgba(${color},${alpha})`);
  f.addColorStop(0.4, `rgba(${color},${alpha * 0.32})`);
  f.addColorStop(1, `rgba(${color},0)`);
  g.fillStyle = f;
  g.fillRect(x - r, y - r, r * 2, r * 2);
};

export const line = (g, color, width, pts) => {
  g.strokeStyle = color;
  g.lineWidth = width;
  g.beginPath();
  pts.forEach(([x, y], k) => (k ? g.lineTo(x, y) : g.moveTo(x, y)));
  g.stroke();
};

export const poly = (g, color, pts) => {
  g.fillStyle = color;
  g.beginPath();
  pts.forEach(([x, y], k) => (k ? g.lineTo(x, y) : g.moveTo(x, y)));
  g.closePath();
  g.fill();
};

/* ---- Plants -------------------------------------------------------------- */

const leaf = (v) => (theme.day
  ? `rgb(${Math.round(30 + 84 * v)},${Math.round(78 + 104 * v)},${Math.round(54 + 70 * v)})`
  : `rgb(${Math.round(62 * v)},${Math.round(138 * v)},${Math.round(108 * v)})`);

// A crown is many leaf clumps, dark at the back and lit on the side facing `lit`.
export function crown(g, rnd, x, y, rx, ry, light, lit = 1) {
  const n = Math.round(26 + rx * 0.9);
  for (let pass = 0; pass < 3; pass++) {
    for (let i = 0; i < n; i++) {
      const a = rnd() * Math.PI * 2;
      const d = Math.sqrt(rnd()) * (1 - pass * 0.13);
      const px = x + Math.cos(a) * rx * d;
      const py = y + Math.sin(a) * ry * d;
      const face = 0.5 + 0.5 * ((Math.cos(a) * d * lit) * 0.6 - Math.sin(a) * d * 0.8);
      const v = light * (0.28 + pass * 0.2 + face * 0.55) * (0.7 + rnd() * 0.5);
      g.fillStyle = leaf(v);
      g.beginPath();
      g.ellipse(px, py, rx * (0.2 - pass * 0.045), ry * (0.17 - pass * 0.04), a, 0, 7);
      g.fill();
    }
  }
}

export function tree(g, rnd, x, base, height, light, lit) {
  const w = height * (0.26 + rnd() * 0.12);
  line(g, pick('rgb(92,106,92)', `rgb(${40 * light},${62 * light},${54 * light})`), Math.max(2, height * 0.035), [[x, base], [x + height * 0.02, base - height * 0.6]]);
  crown(g, rnd, x, base - height * 0.62, w, height * 0.36, light, lit);
  crown(g, rnd, x + w * 0.5 * lit, base - height * 0.48, w * 0.66, height * 0.2, light * 0.9, lit);
}

function palm(g, rnd, x, base, height, light) {
  const top = [x + height * 0.07, base - height];
  g.lineCap = 'round';
  g.strokeStyle = pick('rgb(118,132,116)', `rgb(${92 * light},${112 * light},${102 * light})`);
  g.lineWidth = height * 0.035;
  g.beginPath();
  g.moveTo(x, base);
  g.quadraticCurveTo(x - height * 0.02, base - height * 0.5, top[0], top[1]);
  g.stroke();
  for (let i = 0; i < 13; i++) {
    const a = -Math.PI * (0.02 + (i / 12) * 0.96);
    const len = height * (0.36 + rnd() * 0.1);
    const ex = top[0] + Math.cos(a) * len;
    const ey = top[1] + Math.sin(a) * len * 0.55 + height * 0.15;
    const mx = top[0] + Math.cos(a) * len * 0.55;
    const my = top[1] + Math.sin(a) * len * 0.75 - height * 0.02;
    const v = light * (0.7 + rnd() * 0.5);
    g.strokeStyle = leaf(v);
    g.lineWidth = height * 0.022;
    g.beginPath(); g.moveTo(top[0], top[1]); g.quadraticCurveTo(mx, my, ex, ey); g.stroke();
    // Leaflets hanging from the frond
    g.lineWidth = height * 0.009;
    for (let k = 2; k < 9; k++) {
      const t = k / 9;
      const bx = (1 - t) * (1 - t) * top[0] + 2 * (1 - t) * t * mx + t * t * ex;
      const by = (1 - t) * (1 - t) * top[1] + 2 * (1 - t) * t * my + t * t * ey;
      g.beginPath(); g.moveTo(bx, by); g.lineTo(bx + Math.cos(a) * 5, by + height * 0.075 * (1 - t * 0.5)); g.stroke();
    }
  }
  g.lineCap = 'butt';
}

/* ---- Set pieces ---------------------------------------------------------- */

function lamp(g, x, base, height, reach) {
  const top = base - height;
  line(g, pick('rgb(92,108,108)', 'rgb(150,168,164)'), 2.6, [[x, base], [x, top + 6], [x + reach * 0.5, top], [x + reach, top]]);
  if (theme.day) {
    g.fillStyle = 'rgb(92,108,108)';
    g.fillRect(x + reach - 9, top - 1, 18, 5);
    return;
  }
  glow(g, x + reach, top + 4, height * 0.62, '226,244,236', 0.5);
  // Cone of light and its pool on the ground
  const cone = g.createLinearGradient(0, top, 0, base);
  cone.addColorStop(0, 'rgba(200,236,222,0.26)');
  cone.addColorStop(1, 'rgba(200,236,222,0.02)');
  poly(g, cone, [[x + reach - 4, top + 3], [x + reach + 4, top + 3], [x + reach + height * 0.34, base], [x + reach - height * 0.34, base]]);
  g.save();
  g.translate(x + reach, base + 5);
  g.scale(1, 0.2);
  glow(g, 0, 0, height * 0.62, '196,238,220', 0.55);
  g.restore();
  g.fillStyle = 'rgb(255,255,255)';
  g.fillRect(x + reach - 9, top - 1, 18, 5);
}

function gate(g) {
  // Back pillars
  for (const pts of [[[228, 240], [240, 344]], [[268, 230], [250, 344]], [[628, 230], [648, 340]], [[670, 240], [655, 340]]]) {
    line(g, pick('rgb(166,180,178)', 'rgb(96,116,112)'), 6, pts);
  }

  // Centre booth
  poly(g, pick('rgb(186,198,195)', 'rgb(66,84,82)'), [[416, 298], [532, 298], [532, 360], [416, 360]]);
  poly(g, pick('rgb(62,88,92)', 'rgb(214,246,232)'), [[426, 306], [462, 306], [462, 334], [426, 334]]);
  poly(g, pick('rgb(72,100,104)', 'rgb(190,236,218)'), [[490, 306], [523, 306], [523, 334], [490, 334]]);
  line(g, 'rgb(40,56,54)', 2.5, [[444, 306], [444, 334]]);
  g.fillStyle = 'rgb(34,46,46)';
  g.beginPath(); g.ellipse(472, 270, 80, 15, 0, 0, 7); g.fill();
  const rim = g.createLinearGradient(0, 246, 0, 276);
  rim.addColorStop(0, 'rgb(206,222,218)');
  rim.addColorStop(1, 'rgb(70,88,86)');
  g.fillStyle = rim;
  g.beginPath(); g.ellipse(472, 260, 86, 14, 0, 0, 7); g.fill();

  // Gatehouses: lit stone with panel joints
  for (const [x, y, w, h, door, windowX] of [[47, 264, 148, 106, 66, 128], [678, 266, 230, 92, 716, 842]]) {
    const wall = g.createLinearGradient(x, 0, x + w, 0);
    const towards = x < 400;
    wall.addColorStop(towards ? 0 : 1, pick('rgb(150,164,161)', 'rgb(48,60,60)'));
    wall.addColorStop(towards ? 1 : 0, pick('rgb(204,213,210)', 'rgb(150,168,162)'));
    g.fillStyle = wall;
    g.fillRect(x, y, w, h);
    for (let k = 1; k < 5; k++) line(g, pick('rgba(70,86,86,0.7)', 'rgba(20,28,28,0.75)'), 1.8, [[x, y + (h * k) / 5], [x + w, y + (h * k) / 5]]);
    for (let k = 1; k < w / 34; k++) line(g, pick('rgba(70,86,86,0.45)', 'rgba(20,28,28,0.5)'), 1.6, [[x + k * 34, y], [x + k * 34, y + h]]);
    line(g, 'rgb(214,228,224)', 4, [[x - 3, y], [x + w + 3, y]]);
    poly(g, pick('rgb(52,66,68)', 'rgb(14,20,20)'), [[door, y + 40], [door + 22, y + 40], [door + 22, y + h], [door, y + h]]);
    poly(g, pick('rgb(70,98,104)', 'rgb(226,206,140)'), [[windowX, y + 36], [windowX + 34, y + 36], [windowX + 34, y + 56], [windowX, y + 56]]);
  }

  // Wings: an underside lit from the pillars, ribs, then the rolled metal rim
  const left = () => {
    g.moveTo(18, 226);
    g.bezierCurveTo(60, 178, 220, 143, 440, 140);
    g.bezierCurveTo(440, 190, 330, 246, 130, 250);
    g.bezierCurveTo(70, 250, 20, 250, 18, 226);
  };
  const right = () => {
    g.moveTo(468, 156);
    g.bezierCurveTo(540, 128, 800, 140, 935, 212);
    g.bezierCurveTo(940, 246, 860, 250, 780, 249);
    g.bezierCurveTo(640, 246, 530, 210, 468, 156);
  };
  for (const wing of [left, right]) {
    const isLeft = wing === left;
    g.save();
    g.beginPath(); wing(); g.clip();
    g.fillStyle = pick('rgb(104,122,121)', 'rgb(26,36,36)');
    g.fillRect(0, 120, 973, 140);
    for (const x of isLeft ? [140, 205, 300] : [660, 780, 850]) glow(g, x, 214, 92, pick('206,222,217', '150,214,192'), pick(0.5, 0.62));
    for (let k = 0; k < 12; k++) {
      const x = isLeft ? 62 + k * 33 : 912 - k * 37;
      line(g, pick('rgba(56,72,72,0.85)', 'rgba(12,18,18,0.85)'), 3, [[x, 130], [x + (isLeft ? -32 : 32), 262]]);
      line(g, 'rgba(170,214,200,0.35)', 1.6, [[x + 3, 130], [x + (isLeft ? -29 : 35), 262]]);
    }
    g.restore();
    const metal = g.createLinearGradient(0, 130, 0, 232);
    metal.addColorStop(0, 'rgb(246,252,250)');
    metal.addColorStop(0.45, pick('rgb(196,208,206)', 'rgb(178,196,192)'));
    metal.addColorStop(1, pick('rgb(140,156,154)', 'rgb(112,130,128)'));
    g.lineCap = 'round';
    for (const [color, width, shift] of [[metal, 18, 0], ['rgba(40,52,52,0.55)', 4, 7], ['rgba(255,255,255,0.75)', 3, -5]]) {
      g.strokeStyle = color;
      g.lineWidth = width;
      g.beginPath();
      if (isLeft) { g.moveTo(28, 226 + shift); g.bezierCurveTo(72, 184 + shift, 220, 152 + shift, 432, 148 + shift); }
      else { g.moveTo(500, 150 + shift); g.bezierCurveTo(580, 138 + shift, 800, 152 + shift, 926, 218 + shift); }
      g.stroke();
    }
    g.lineCap = 'butt';
  }

  // Upper disc
  const disc = g.createLinearGradient(0, 68, 0, 140);
  disc.addColorStop(0, 'rgb(252,255,254)');
  disc.addColorStop(0.4, pick('rgb(190,203,201)', 'rgb(166,186,182)'));
  disc.addColorStop(1, pick('rgb(120,138,136)', 'rgb(74,92,90)'));
  g.fillStyle = disc;
  g.beginPath(); g.ellipse(480, 104, 168, 36, 0, 0, 7); g.fill();
  g.save();
  g.beginPath(); g.ellipse(480, 115, 150, 24, 0, 0, 7); g.clip();
  g.fillStyle = pick('rgb(98,116,115)', 'rgb(24,34,34)');
  g.fillRect(310, 80, 340, 64);
  glow(g, 424, 128, 74, pick('206,222,217', '150,214,192'), pick(0.45, 0.7));
  glow(g, 552, 128, 74, pick('206,222,217', '150,214,192'), pick(0.45, 0.7));
  for (let k = -7; k <= 7; k++) line(g, pick('rgba(52,68,68,0.85)', 'rgba(10,16,16,0.85)'), 2.6, [[480 + k * 9, 88], [480 + k * 24, 142]]);
  g.restore();

  // Front pillars: white tubes, shaded on the far side
  for (const [a, b, c, d] of [
    [130, 206, 157, 352], [202, 192, 168, 352], [420, 114, 478, 364],
    [558, 114, 522, 366], [778, 196, 808, 326], [850, 206, 830, 330],
  ]) {
    line(g, 'rgb(112,132,128)', 9, [[a, b], [c, d]]);
    line(g, 'rgb(244,250,248)', 5, [[a - 1.5, b], [c - 1.5, d]]);
  }

  // LED board
  if (!theme.day) glow(g, 500, 205, 130, '47,184,146', 0.3);
  poly(g, 'rgb(236,244,242)', [[434, 162], [566, 162], [566, 246], [434, 246]]);
  poly(g, 'rgb(8,14,14)', [[LED.x, LED.y], [LED.x + LED.w, LED.y], [LED.x + LED.w, LED.y + LED.h], [LED.x, LED.y + LED.h]]);
}

function ground(g, x0, x1) {
  const asphalt = g.createLinearGradient(0, GROUND - 14, 0, FLOOR + 20);
  asphalt.addColorStop(0, pick('rgb(172,181,180)', 'rgb(38,50,50)'));
  asphalt.addColorStop(1, pick('rgb(142,152,153)', 'rgb(20,27,29)'));
  g.fillStyle = asphalt;
  g.fillRect(x0, GROUND - 12, x1 - x0, FLOOR - GROUND + 160);

  // Grass bank on the left, with a kerb along the road
  poly(g, pick('rgb(140,184,142)', 'rgb(17,50,39)'), [[x0, 340], [300, 340], [214, 372], [20, 420], [-230, 500], [x0, 500]]);
  line(g, pick('rgb(242,246,245)', 'rgb(170,190,184)'), 3.4, [[300, 345], [214, 374], [20, 422], [-230, 502]]);

  // Light spilling from under the canopies, or their shade by day
  g.save();
  g.translate(480, 372);
  g.scale(1, 0.16);
  glow(g, -250, 0, 260, pick('74,92,92', '150,220,196'), 0.55);
  glow(g, 260, 0, 280, pick('74,92,92', '150,220,196'), 0.55);
  if (!theme.day) glow(g, 20, 40, 200, '47,200,150', 0.6);
  g.restore();

  // Lane lines in perspective: out on the left, in on the right
  const lane = (far, near, width, dashes, color) => {
    for (let i = 0; i < dashes; i++) {
      const a = Math.pow(i / dashes, 1.7);
      const b = dashes === 1 ? 1 : Math.pow((i + 0.5) / dashes, 1.7);
      const p = (t, w) => [lerp(far, near, t) + w * (0.15 + t), lerp(GROUND - 4, FLOOR + 24, t)];
      poly(g, color, [p(a, -width), p(a, width), p(b, width), p(b, -width)]);
    }
  };
  lane(398, 318, 5, 1, pick('rgb(248,250,250)', 'rgb(188,204,200)'));
  lane(352, 60, 5, 7, pick('rgb(255,255,255)', 'rgb(214,226,222)'));
  lane(566, 640, 5, 1, pick('rgb(248,250,250)', 'rgb(188,204,200)'));
  lane(612, 900, 5, 7, pick('rgb(255,255,255)', 'rgb(214,226,222)'));
  // Stop bar across the exit lane
  poly(g, pick('rgb(222,170,62)', 'rgb(208,178,102)'), [[262, 396], [384, 396], [380, 402], [246, 402]]);

  // Median island under the booth
  g.fillStyle = pick('rgb(228,234,233)', 'rgb(120,138,134)');
  g.beginPath(); g.ellipse(478, 366, 92, 10, 0, 0, 7); g.fill();
  g.fillStyle = pick('rgb(156,170,168)', 'rgb(58,72,70)');
  g.beginPath(); g.ellipse(478, 363, 88, 8, 0, 0, 7); g.fill();
}

function cone(g, x, y, s) {
  poly(g, 'rgb(255,122,107)', [[x - 5 * s, y], [x, y - 17 * s], [x + 5 * s, y]]);
  line(g, 'rgb(246,250,249)', 2.6 * s, [[x - 3 * s, y - 7 * s], [x + 3 * s, y - 7 * s]]);
}

function paintStill(g, x0, x1, y0) {
  const rnd = seeded(41);

  // Sky, brighter towards the campus lights at the horizon
  const sky = g.createLinearGradient(0, y0, 0, GROUND);
  sky.addColorStop(0, pick('rgb(150,197,209)', 'rgb(14,18,23)'));
  sky.addColorStop(0.5, pick('rgb(186,217,222)', 'rgb(20,38,42)'));
  sky.addColorStop(0.82, pick('rgb(222,237,236)', 'rgb(30,74,68)'));
  sky.addColorStop(1, pick('rgb(242,248,245)', 'rgb(64,138,116)'));
  g.fillStyle = sky;
  g.fillRect(x0, y0, x1 - x0, GROUND - y0 + 4);
  if (!theme.day) glow(g, 470, 330, 420, '96,206,166', 0.3);

  // Moon with a few seas, or the sun
  const mx = 850;
  const my = y0 + (60 - y0) * 0.36;
  glow(g, mx, my, 150, pick('255,236,176', '210,236,228'), pick(0.8, 0.34));
  g.fillStyle = pick('rgb(255,200,84)', 'rgb(240,248,245)');
  g.beginPath(); g.arc(mx, my, 24, 0, 7); g.fill();
  g.fillStyle = 'rgb(186,204,199)';
  if (!theme.day) for (const [dx, dy, r] of [[-7, -5, 6], [7, 3, 5], [-3, 10, 4], [10, -9, 3]]) { g.beginPath(); g.arc(mx + dx, my + dy, r, 0, 7); g.fill(); }

  // Long clouds, lit from the moon side
  for (let i = 0; i < 11; i++) {
    const cx = lerp(x0, x1, rnd());
    const cy = lerp(y0 + 20, 210, rnd());
    const len = 90 + rnd() * 170;
    for (let k = 0; k < 16; k++) {
      const px = cx + (rnd() - 0.5) * len * 1.7;
      g.save();
      g.translate(px, cy + (rnd() - 0.5) * 14);
      g.scale(1, 0.2);
      glow(g, 0, 0, 34 + rnd() * 52, pick('255,255,255', '150,190,180'), pick(0.6, 0.1) + 0.1 * clamp(1 - Math.abs(px - mx) / 500));
      g.restore();
    }
  }

  // Two ridges of forested hill
  for (const [base, rise, step, light, seed] of [[258, 50, 15, 0.44, 5], [306, 30, 17, 0.62, 9]]) {
    const r = seeded(seed);
    const ridge = (x) => base - rise * (0.5 + 0.5 * Math.sin(x * 0.0052 + seed)) - 14 * Math.sin(x * 0.017 + seed * 2);
    g.fillStyle = pick(`rgb(${168 - 60 * light},${198 - 46 * light},${182 - 62 * light})`, `rgb(${24 * light},${72 * light},${58 * light})`);
    g.beginPath();
    g.moveTo(x0, GROUND);
    for (let x = x0; x <= x1 + 10; x += 10) g.lineTo(x, ridge(x));
    g.lineTo(x1 + 10, GROUND);
    g.fill();
    for (let x = x0; x < x1; x += step) {
      for (let y = ridge(x); y < GROUND - 8; y += 17) crown(g, r, x + r() * 12, y + r() * 8, 13 + r() * 7, 10 + r() * 4, light * (0.7 + r() * 0.45), x < 480 ? 1 : -1);
    }
  }

  // Standing trees: a tall stand on the right, as at the real gate, and an avenue on the left
  for (const [x, base, h, l] of [[716, 300, 190, 0.6], [770, 306, 262, 0.82], [838, 306, 236, 0.74], [904, 312, 290, 0.9], [968, 316, 250, 0.8], [1040, 318, 280, 0.7]]) tree(g, rnd, x, base, h, l, -1);
  for (const [x, base, h, l] of [[-40, 342, 150, 0.8], [-128, 344, 190, 0.74], [-226, 346, 156, 0.86], [-330, 350, 206, 0.7], [-430, 352, 170, 0.82], [-540, 352, 210, 0.7], [-650, 352, 180, 0.7], [330, 338, 72, 0.9], [300, 336, 92, 0.8], [596, 336, 74, 0.9]]) tree(g, rnd, x, base, h, l, 1);

  ground(g, x0, x1);
  for (const x of [-500, -330, -160]) lamp(g, x, 366, 124, 34);

  // Low hedge along the bank, then the gate over everything behind it
  for (let x = Math.max(x0, -620); x < 40; x += 22) crown(g, rnd, x, 362 + (40 - x) * 0.012, 17, 9, 0.95, 1);
  gate(g);

  palm(g, rnd, 6, 372, 246, 1);
  palm(g, rnd, -62, 392, 196, 0.9);

  // Clipped bush and cones in the foreground
  crown(g, rnd, 812, 396, 92, 46, 1.35, -1);
  crown(g, rnd, 944, 420, 70, 34, 1.1, -1);
  for (const [x, y, s] of [[206, 380, 0.9], [236, 384, 1], [268, 388, 1.05], [410, 382, 0.95], [566, 378, 0.95], [592, 386, 1.05]]) cone(g, x, y, s);
}

/* ---- Traffic ------------------------------------------------------------- */

// Outbound cars show headlights, inbound cars show tail lights.
function place(car, t) {
  const p = ((t + car.offset) % car.period) / car.period;
  const q = Math.pow(p, 1.9);
  const s = 0.2 + q * 1.25;
  return car.out
    ? { p: q, s, x: lerp(374, 96, q), y: lerp(350, 500, q) }
    : { p: 1 - q, s: 0.2 + Math.pow(1 - p, 1.9) * 1.25, x: lerp(590, 812, Math.pow(1 - p, 1.9)), y: lerp(350, 500, Math.pow(1 - p, 1.9)) };
}

function vehicle(g, { x, y, s }, out) {
  const w = 62 * s;
  const h = 46 * s;
  g.fillStyle = pick('rgba(60,74,76,0.55)', 'rgba(6,9,10,0.7)');
  g.beginPath(); g.ellipse(x, y, w * 0.6, h * 0.14, 0, 0, 7); g.fill();
  if (out && !theme.day) {
    // Beams reaching along the road
    const beam = g.createLinearGradient(0, y, 0, y + 80 * s);
    beam.addColorStop(0, 'rgba(236,250,244,0.42)');
    beam.addColorStop(1, 'rgba(236,250,244,0)');
    poly(g, beam, [[x - w * 0.4, y - h * 0.2], [x + w * 0.4, y - h * 0.2], [x + w * 0.7, y + 80 * s], [x - w * 1.2, y + 80 * s]]);
  }
  const body = g.createLinearGradient(0, y - h, 0, y);
  body.addColorStop(0, out ? pick('rgb(250,252,252)', 'rgb(210,222,219)') : pick('rgb(92,134,138)', 'rgb(120,140,136)'));
  body.addColorStop(1, out ? pick('rgb(176,190,190)', 'rgb(96,114,110)') : pick('rgb(48,84,90)', 'rgb(48,62,60)'));
  poly(g, body, [[x - w * 0.32, y - h], [x + w * 0.32, y - h], [x + w * 0.45, y - h * 0.56], [x + w * 0.5, y - h * 0.5], [x + w * 0.5, y - h * 0.08], [x - w * 0.5, y - h * 0.08], [x - w * 0.5, y - h * 0.5], [x - w * 0.45, y - h * 0.56]]);
  poly(g, 'rgb(18,36,36)', [[x - w * 0.28, y - h * 0.93], [x + w * 0.28, y - h * 0.93], [x + w * 0.38, y - h * 0.58], [x - w * 0.38, y - h * 0.58]]);
  poly(g, 'rgb(12,16,17)', [[x - w * 0.46, y - h * 0.12], [x - w * 0.28, y - h * 0.12], [x - w * 0.28, y + h * 0.02], [x - w * 0.46, y + h * 0.02]]);
  poly(g, 'rgb(12,16,17)', [[x + w * 0.28, y - h * 0.12], [x + w * 0.46, y - h * 0.12], [x + w * 0.46, y + h * 0.02], [x + w * 0.28, y + h * 0.02]]);
  poly(g, 'rgb(236,244,242)', [[x - w * 0.14, y - h * 0.28], [x + w * 0.14, y - h * 0.28], [x + w * 0.14, y - h * 0.17], [x - w * 0.14, y - h * 0.17]]);
  for (const side of [-1, 1]) {
    const lx = x + side * w * 0.38;
    const ly = y - h * 0.4;
    if (!theme.day) glow(g, lx, ly, (out ? 34 : 24) * s + 5, out ? '240,252,246' : '255,96,80', out ? 0.85 : 0.8);
    g.fillStyle = out ? pick('rgb(120,146,150)', 'rgb(255,255,255)') : pick('rgb(206,52,38)', 'rgb(255,122,107)');
    g.fillRect(lx - w * 0.09, ly - h * 0.07, w * 0.18, h * 0.14);
  }
}

/* ---- Scene --------------------------------------------------------------- */

export function gateNightScene({ messages, passes }) {
  const hd = createHdRenderer();
  let still = null;
  const period = 9;
  const cars = passes.map((pass, i) => ({ ...pass, out: i % 2 === 0, period, offset: (i * period) / passes.length }));

  const view = ({ w, h }) => {
    if (w < 640) {
      const s = (w * 1.28) / 973;
      return { s, ox: w * 0.5 - 486 * s, oy: h - FLOOR * s - 26 };
    }
    const s = Math.min((w * (w < 980 ? 0.8 : 0.68)) / 973, (h * 0.94) / FLOOR);
    return { s, ox: w - 962 * s, oy: h - FLOOR * s - (w < 980 ? 44 : 0) };
  };

  return {
    start: 4.6,

    render(ctx, grid, t, palette, fontFamily, font) {
      const { w, h } = grid;
      const v = view(grid);
      const x0 = -v.ox / v.s - 4;
      const x1 = (w - v.ox) / v.s + 16;
      const y0 = -v.oy / v.s - 4;

      if (hd.resize(grid, Math.min(window.devicePixelRatio || 1, 2))) {
        still = document.createElement('canvas');
        still.width = Math.ceil(w) + 8; // cover the grid's overhang
        still.height = Math.ceil(h) + 8;
        const g = still.getContext('2d');
        g.setTransform(v.s, 0, 0, v.s, v.ox, v.oy);
        paintStill(g, x0, x1, y0);
      }

      const placed = cars.map((car) => ({ car, at: place(car, t) })).sort((a, b) => a.at.y - b.at.y);

      hd.sample(grid, (g) => {
        g.drawImage(still, 0, 0);
        g.save();
        g.translate(v.ox, v.oy);
        g.scale(v.s, v.s);
        // Stars, some of them breathing
        const rnd = seeded(7);
        for (let i = 0; i < (theme.day ? 0 : 90); i++) {
          const x = lerp(x0, x1, rnd());
          const y = lerp(y0, 150, rnd() * rnd());
          const pulse = 0.5 + 0.5 * Math.sin(t * (0.6 + rnd()) + i);
          const behindGate = x > 300 && x < 660 && y > 60;
          if (!behindGate) { g.fillStyle = `rgba(226,242,236,${0.2 + 0.6 * pulse * rnd()})`; g.fillRect(x, y, 2.6, 2.6); }
        }
        // Sheen along the upper disc
        const sweep = 300 + ((t % 6) / 6) * 520;
        g.save();
        g.beginPath(); g.ellipse(480, 104, 168, 36, 0, Math.PI, 0); g.clip();
        glow(g, sweep, 88, 60, pick('255,255,255', '47,214,160'), 0.85);
        g.restore();
        placed.forEach(({ car, at }) => vehicle(g, at, car.out));
        g.restore();
      }, (u, y) => {
        // Hold the picture back behind the headline and buttons.
        if (w < 640) return pick(0.1, 0.16) + pick(0.9, 0.84) * smooth(0.46, 0.6, y);
        const quiet = (1 - smooth(0.36, w < 980 ? 0.74 : 0.6, u)) * (1 - smooth(0.48, 0.64, y));
        return 1 - quiet * pick(0.86, 0.74);
      });
      hd.draw(ctx, grid, font);

      // The LED board stays real type, so it is sharp at any size.
      const bx = LED.x * v.s + v.ox;
      const by = LED.y * v.s + v.oy;
      const bw = LED.w * v.s;
      const bh = LED.h * v.s;
      const step = t / 3.2;
      const [value, caption, alert] = messages[Math.floor(step) % messages.length];
      ctx.fillStyle = '#10171a';
      ctx.fillRect(bx, by, bw, bh);
      ctx.save();
      ctx.beginPath();
      ctx.rect(bx, by, bw * clamp((step % 1) * 8), bh);
      ctx.clip();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = alert ? '#ff7a6b' : '#2fb892'; // the board is dark in both themes
      ctx.font = `500 ${bh * 0.5}px ${fontFamily}`;
      ctx.fillText(value, bx + bw / 2, by + bh * 0.4, bw * 0.92);
      if (bh > 34) {
        ctx.fillStyle = '#f6faf9';
        ctx.font = `400 ${Math.max(9, bh * 0.2)}px ${fontFamily}`;
        ctx.fillText(caption, bx + bw / 2, by + bh * 0.8, bw * 0.92);
      }
      ctx.restore();

      // The detector reads each car leaving the gate as it passes CAM-01.
      for (const { car, at } of placed) {
        if (!car.out || at.p < 0.1 || at.p > 0.62) continue;
        const over = car.speed > 35;
        const cw = 74 * at.s * v.s;
        const chh = 58 * at.s * v.s;
        drawBox(ctx, { x: at.x * v.s + v.ox - cw / 2, y: at.y * v.s + v.oy - chh + 4, w: cw, h: chh }, over ? palette.danger : palette.mint,
          over ? `${car.plate}  ${car.speed} km/h` : `${car.speed} km/h`, palette.ink, fontFamily);
      }
    },
  };
}
