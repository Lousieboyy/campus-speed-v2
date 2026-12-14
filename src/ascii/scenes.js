// HD scenes for <AsciiField>. Each factory returns { render, start?, followsPointer? }.
// Vehicles are ray marched in metres; every scene is a full picture, edge to edge.
import { clamp, drawBox, drawTag, pick, theme } from './engine';
import { createHdRenderer } from './hd';
import { glow, lerp, line, poly, seeded, smooth, crown, tree } from './gateNight';

const deviceScale = () => Math.min(window.devicePixelRatio || 1, 2);

/* --------------------------------------------------------------------------
   Noise
   -------------------------------------------------------------------------- */
const hash = (x, y) => {
  let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};
const noise = (x, y) => {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const fx = x - xi;
  const fy = y - yi;
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);
  const a = hash(xi, yi) + (hash(xi + 1, yi) - hash(xi, yi)) * sx;
  const b = hash(xi, yi + 1) + (hash(xi + 1, yi + 1) - hash(xi, yi + 1)) * sx;
  return a + (b - a) * sy;
};

// Shaders write their result here instead of allocating a colour per ray.
const C = [0, 0, 0];
const put = (r, g, b) => { C[0] = r; C[1] = g; C[2] = b; };
const add = (r, g, b, k) => { C[0] += r * k; C[1] += g * k; C[2] += b * k; };
const mix = (r, g, b, k) => { C[0] += (r - C[0]) * k; C[1] += (g - C[1]) * k; C[2] += (b - C[2]) * k; };

/* --------------------------------------------------------------------------
   The car. Origin on the ground, +x is the nose.
   -------------------------------------------------------------------------- */
const BODY = 1;
const CABIN = 2;
const WHEEL = 3;
let material = 0;

function roundedBox(qx, qy, qz, r) {
  const ax = Math.max(qx, 0);
  const ay = Math.max(qy, 0);
  const az = Math.max(qz, 0);
  return Math.sqrt(ax * ax + ay * ay + az * az) + Math.min(Math.max(qx, qy, qz), 0) - r;
}

function carDistance(x, y, z) {
  const az = Math.abs(z);
  const slope = y + 0.07 * Math.max(0, x - 0.6) + 0.03 * Math.max(0, -x - 1.2);
  let d = roundedBox(Math.abs(x) - 1.94, Math.abs(slope - 0.6) - 0.14, az - 0.7, 0.17);
  material = BODY;

  const lift = clamp(y - 0.8, 0, 0.7);
  const cabin = roundedBox(Math.abs(x + 0.22) - (1.12 - lift * 0.95), Math.abs(y - 1.06) - 0.26, az - (0.62 - lift * 0.24), 0.09) * 0.78;
  if (cabin < d) { d = cabin; material = CABIN; }

  const wx = Math.abs(x) - 1.27;
  const wheel = Math.max(Math.sqrt(wx * wx + (y - 0.35) * (y - 0.35)) - 0.35, Math.abs(az - 0.78) - 0.12);
  if (wheel < d) { d = wheel; material = WHEEL; }
  return d;
}

function traceCar(ox, oy, oz, dx, dy, dz, paint) {
  // Slab test against the bounding box skips most of the frame.
  let near = 0;
  let far = 1e9;
  for (let i = 0; i < 3; i++) {
    const o = i === 0 ? ox : i === 1 ? oy : oz;
    const d = i === 0 ? dx : i === 1 ? dy : dz;
    const lo = i === 0 ? -2.2 : i === 1 ? 0 : -1;
    const hi = i === 0 ? 2.2 : i === 1 ? 1.5 : 1;
    if (Math.abs(d) < 1e-6) { if (o < lo || o > hi) return false; continue; }
    const a = (lo - o) / d;
    const b = (hi - o) / d;
    near = Math.max(near, Math.min(a, b));
    far = Math.min(far, Math.max(a, b));
    if (near > far) return false;
  }
  let t = near;
  for (let i = 0; i < 36 && t < far; i++) {
    const d = carDistance(ox + dx * t, oy + dy * t, oz + dz * t);
    if (d < 0.012) { shadeCar(ox + dx * t, oy + dy * t, oz + dz * t, dx, dy, dz, paint); return true; }
    t += d;
  }
  return false;
}

function shadeCar(x, y, z, dx, dy, dz, paint) {
  const m = material;
  const e = 0.02;
  let nx = carDistance(x + e, y, z) - carDistance(x - e, y, z);
  let ny = carDistance(x, y + e, z) - carDistance(x, y - e, z);
  let nz = carDistance(x, y, z + e) - carDistance(x, y, z - e);
  const n = Math.hypot(nx, ny, nz) || 1;
  nx /= n; ny /= n; nz /= n;
  const az = Math.abs(z);

  if (m === WHEEL) {
    const wx = Math.abs(x) - 1.27;
    const r = Math.hypot(wx, y - 0.35);
    const spoke = Math.cos(Math.atan2(y - 0.35, wx) * 5) > 0.1;
    if (r < 0.23 && Math.abs(nz) > 0.5) { if (spoke || r < 0.06) put(186, 200, 197); else put(44, 54, 54); } else put(22, 26, 28);
    return;
  }

  const diffuse = Math.max(0, nx * 0.38 + ny * 0.8 + nz * 0.46);
  const facing = dx * nx + dy * ny + dz * nz;
  const ry = dy - 2 * facing * ny;
  const rx = dx - 2 * facing * nx;
  const fresnel = Math.pow(1 - Math.min(1, Math.abs(facing)), 3);
  if (theme.day) { shadeCarDay(m, x, y, az, ny, nz, diffuse, ry, fresnel, paint); return; }
  // Reflected night: teal horizon, dark sky above, lamps as a hard highlight.
  const horizon = Math.exp(-Math.pow((ry - 0.12) * 3.4, 2));
  const spark = Math.pow(clamp(0.5 + 0.5 * Math.sin(ry * 5.2 + rx * 2.4 + 0.8)), 7);

  if (m === CABIN) {
    const roof = ny > 0.8;
    const pillar = (Math.abs(x + 0.3) < 0.06 && az > 0.5) || y < 0.83;
    if (!roof && !pillar) {
      put(16, 32, 34);
      add(70, 176, 146, horizon * 0.6 + fresnel * 0.35);
      add(214, 240, 232, spark * 0.5);
      return;
    }
  } else {
    // Lights, plate and grille sit on the body
    if (x > 1.9 && az > 0.42 && y > 0.5 && y < 0.76) { put(255, 255, 250); return; }
    if (x < -1.95 && az > 0.4 && y > 0.54 && y < 0.8) { put(255, 92, 78); return; }
    if (Math.abs(x) > 2 && az < 0.3 && y > 0.42 && y < 0.56) { put(238, 244, 242); return; }
    if (x > 2.02 && az < 0.42 && y > 0.56 && y < 0.72) { const bar = Math.sin(y * 150) > 0; put(bar ? 88 : 22, bar ? 102 : 28, bar ? 100 : 28); return; }
  }

  const light = 0.2 + 0.72 * diffuse;
  put(paint[0] * light, paint[1] * light, paint[2] * light);
  add(96, 208, 170, horizon * 0.28 + fresnel * 0.3);
  add(255, 255, 255, spark * 0.42 * (0.35 + diffuse));
  // Sill, door seams and handles give the side its scale
  if (m === BODY && Math.abs(nz) > 0.6) {
    if (y < 0.5) mix(18, 24, 24, 0.55);
    if (Math.abs(x - 0.78) < 0.02 || Math.abs(x + 0.3) < 0.02 || Math.abs(x + 1.02) < 0.02) mix(10, 14, 14, 0.75);
    if (y > 0.66 && y < 0.7 && (Math.abs(x + 0.12) < 0.1 || Math.abs(x + 0.84) < 0.1)) add(255, 255, 255, 0.4);
  }
}

// Daylight: the sky falls on every upward face, so form comes from shade, not glow.
function shadeCarDay(m, x, y, az, ny, nz, diffuse, ry, fresnel, paint) {
  if (m === CABIN) {
    const roof = ny > 0.8;
    const pillar = (Math.abs(x + 0.3) < 0.06 && az > 0.5) || y < 0.83;
    if (!roof && !pillar) {
      put(34, 58, 64);
      mix(176, 214, 218, smooth(-0.1, 0.7, ry) * 0.6 + fresnel * 0.2);
      return;
    }
  } else {
    if (x > 1.9 && az > 0.42 && y > 0.5 && y < 0.76) { put(246, 250, 248); return; }
    if (x < -1.95 && az > 0.4 && y > 0.54 && y < 0.8) { put(204, 48, 36); return; }
    if (Math.abs(x) > 2 && az < 0.3 && y > 0.42 && y < 0.56) { put(250, 252, 251); return; }
    if (x > 2.02 && az < 0.42 && y > 0.56 && y < 0.72) {
      const bar = Math.sin(y * 150) > 0;
      put(bar ? 110 : 34, bar ? 124 : 44, bar ? 124 : 46);
      return;
    }
  }
  const light = 0.42 + 0.68 * diffuse;
  put(paint[0] * light, paint[1] * light, paint[2] * light);
  mix(236, 246, 246, smooth(0.35, 0.95, ry) * 0.5 + fresnel * 0.12);
  if (m === BODY && Math.abs(nz) > 0.6) {
    if (y < 0.5) mix(40, 50, 52, 0.6);
    if (Math.abs(x - 0.78) < 0.02 || Math.abs(x + 0.3) < 0.02 || Math.abs(x + 1.02) < 0.02) mix(30, 38, 40, 0.75);
  }
}

/* --------------------------------------------------------------------------
   The world around the car
   -------------------------------------------------------------------------- */
const MOON = [-0.83, 0.24, -0.5];

function shadeSky(dx, dy, dz) {
  const az = Math.atan2(dz, dx);
  const ridge = 0.075 + 0.025 * Math.sin(az * 3 + 1) + 0.018 * Math.sin(az * 7.3);
  const tops = 0.02 + 0.085 * noise(az * 8 + 40, 3) + 0.035 * noise(az * 24 + 90, 7);

  if (theme.day) { shadeSkyDay(az, dx, dy, dz, ridge, tops); return; }

  if (dy < tops) {
    // Tree crowns: leaf noise, lit from the lamps below
    const leaf = noise(az * 70 + 300, dy * 120);
    const clump = noise(az * 16 + 100, dy * 34 + 20);
    const v = (0.1 + 0.95 * clump * clump + 0.5 * leaf * leaf) * (0.6 + 0.6 * clamp(dy / tops));
    put(58 * v, 138 * v, 106 * v);
  } else if (dy < ridge) {
    const v = 0.55 + 0.3 * noise(az * 40 + 200, dy * 90);
    put(26 * v, 66 * v, 56 * v);
  } else {
    const k = Math.exp(-dy * 4.2);
    put(15 + 52 * k, 21 + 122 * k, 27 + 96 * k);
    const cloud = noise(az * 4 + 60, dy * 26) * noise(az * 11 + 20, dy * 44 + 8);
    add(150, 190, 180, Math.max(0, cloud - 0.3) * 0.7);
    const star = hash(Math.floor(az * 90) + 5000, Math.floor(dy * 110));
    if (star > 0.988) add(226, 242, 236, 0.5 + 40 * (star - 0.988));
    const moon = dx * MOON[0] + dy * MOON[1] + dz * MOON[2];
    if (moon > 0.9965) put(240, 248, 245);
    else if (moon > 0.9) add(190, 224, 212, Math.pow((moon - 0.9) / 0.1, 3) * 0.5);
  }

  // Street lamps at even steps around the horizon
  const step = 0.42;
  const la = az / step - Math.floor(az / step) - 0.5;
  const ld = Math.hypot(la * step, (dy - 0.15) * 1.1);
  if (dy > 0 && dy < 0.15 && Math.abs(la * step) < 0.004) mix(150, 168, 164, 0.8);
  if (ld < 0.12) add(220, 246, 234, Math.pow(1 - ld / 0.12, 3) * 0.95);
}

function shadeSkyDay(az, dx, dy, dz, ridge, tops) {
  if (dy < tops) {
    const clump = noise(az * 16 + 100, dy * 34 + 20);
    const fine = noise(az * 70 + 300, dy * 120);
    const v = (0.15 + 0.8 * clump + 0.35 * fine * fine) * (0.55 + 0.6 * clamp(dy / tops));
    put(36 + 92 * v, 84 + 106 * v, 58 + 74 * v);
  } else if (dy < ridge) {
    put(150, 188, 170);
  } else {
    const k = Math.exp(-dy * 3.4);
    put(150 + 88 * k, 197 + 50 * k, 209 + 35 * k);
    const cloud = noise(az * 4 + 60, dy * 22) * 0.6 + noise(az * 11 + 20, dy * 40 + 8) * 0.4;
    mix(255, 255, 255, smooth(0.45, 0.75, cloud) * 0.9);
    const sun = dx * MOON[0] + dy * MOON[1] + dz * MOON[2];
    if (sun > 0.9965) put(255, 200, 84);
    else if (sun > 0.94) mix(255, 238, 184, Math.pow((sun - 0.94) / 0.06, 2) * 0.8);
  }
  const la = az / 0.42 - Math.floor(az / 0.42) - 0.5;
  if (dy > 0 && dy < 0.15 && Math.abs(la * 0.42) < 0.004) mix(84, 100, 100, 0.8);
}

// Shared road surface: light thrown by the car, its shadow, and distance haze.
function finishGround(forward, side, dist, lit) {
  const a = Math.abs(side);
  if (theme.day) {
    // Soft shadow, pulled away from the sun
    const edge = Math.max(Math.abs(forward - 0.1) - 2.2, Math.abs(side + 0.25) - 1.1);
    mix(62, 76, 80, (1 - smooth(-0.15, 0.3, edge)) * 0.78);
    mix(222, 236, 232, smooth(9, 46, dist) * 0.75);
    return;
  }
  if (Math.abs(forward) < 2.25 && a < 1.02) { mix(6, 9, 10, 0.9); return; }
  if (lit) {
    const ahead = forward - 2.1;
    if (ahead > 0 && ahead < 12) {
      const spread = 0.75 + ahead * 0.3;
      if (a < spread) add(210, 232, 222, 0.62 * Math.pow(1 - ahead / 12, 1.6) * Math.pow(1 - a / spread, 0.7));
    }
    const behind = -2.1 - forward;
    if (behind > 0 && behind < 4.5 && a < 1.7) add(255, 70, 56, 0.4 * Math.pow(1 - behind / 4.5, 2) * (1 - a / 1.7));
  }
  mix(24, 58, 52, smooth(9, 46, dist) * 0.8);
}

const asphalt = (gx, gz) => { const v = 0.82 + 0.34 * noise(gx * 2.6, gz * 2.6); if (theme.day) put(156 * v + 12, 166 * v + 12, 167 * v + 12); else put(40 * v, 50 * v, 51 * v); };
const grass = (gx, gz) => { const v = 0.22 + 1.05 * noise(gx * 0.7, gz * 0.7) * (0.55 + 0.7 * noise(gx * 3, gz * 3)); if (theme.day) put(104 + 46 * v, 152 + 42 * v, 108 + 40 * v); else put(34 * v, 96 * v, 71 * v); };

/* --------------------------------------------------------------------------
   Camera loop. Returns the car's box on screen and a projector.
   -------------------------------------------------------------------------- */
function renderWorld(grid, rgb, { eye, target, zoom, cx = 0.5, cy = 0.5, car, ground, shade }) {
  const { cols, rows, cw, ch, w, h } = grid;
  let fx = target[0] - eye[0];
  let fy = target[1] - eye[1];
  let fz = target[2] - eye[2];
  const fl = Math.hypot(fx, fy, fz);
  fx /= fl; fy /= fl; fz /= fl;
  const rl = Math.hypot(fx, fz);
  const rx = -fz / rl;
  const rz = fx / rl;
  const ux = -rz * fy;
  const uy = rz * fx - rx * fz;
  const uz = rx * fy;
  const scale = 1 / (zoom * Math.min(w, h * 1.5));
  let x0 = cols; let x1 = -1; let y0 = rows; let y1 = -1;

  for (let j = 0; j < rows; j++) {
    const v = -((j + 0.5) * ch - h * cy) * scale;
    for (let i = 0; i < cols; i++) {
      const u = ((i + 0.5) * cw - w * cx) * scale;
      let dx = fx + rx * u + ux * v;
      let dy = fy + uy * v;
      let dz = fz + rz * u + uz * v;
      const dl = Math.sqrt(dx * dx + dy * dy + dz * dz);
      dx /= dl; dy /= dl; dz /= dl;

      if (traceCar(eye[0] - car.x, eye[1], eye[2] - car.z, dx, dy, dz, car.paint)) {
        if (i < x0) x0 = i;
        if (i > x1) x1 = i;
        if (j < y0) y0 = j;
        if (j > y1) y1 = j;
      } else if (dy < -0.004) {
        const t = -eye[1] / dy;
        const gx = eye[0] + dx * t;
        const gz = eye[2] + dz * t;
        ground(gx, gz, t);
        finishGround(gx - car.x, gz - car.z, t, car.lit !== false);
      } else {
        shadeSky(dx, dy, dz);
      }
      const k = (j * cols + i) * 3;
      const f = shade ? shade(i / cols, j / rows) : 1;
      const fade = theme.day ? 1 - f : 0; // quiet areas go to the page: light by day, dark by night
      rgb[k] = C[0] * f + 246 * fade;
      rgb[k + 1] = C[1] * f + 250 * fade;
      rgb[k + 2] = C[2] * f + 249 * fade;
    }
  }

  const project = (x, y, z) => {
    const px = x - eye[0];
    const py = y - eye[1];
    const pz = z - eye[2];
    const depth = px * fx + py * fy + pz * fz;
    return { x: w * cx + (px * rx + pz * rz) / depth / scale, y: h * cy - (px * ux + py * uy + pz * uz) / depth / scale, depth };
  };
  const box = x1 < 0 ? null : { x: x0 * cw - 8, y: y0 * ch - 8, w: (x1 - x0 + 1) * cw + 16, h: (y1 - y0 + 1) * ch + 16 };
  return { box, project, unit: 1 / scale };
}

// Bloom around a lamp, added straight into the cell colours.
function bloom(grid, rgb, p, radius, color, strength) {
  const { cols, rows, cw, ch } = grid;
  for (let j = Math.max(0, Math.floor((p.y - radius) / ch)); j <= Math.min(rows - 1, (p.y + radius) / ch); j++) {
    for (let i = Math.max(0, Math.floor((p.x - radius) / cw)); i <= Math.min(cols - 1, (p.x + radius) / cw); i++) {
      const d = Math.hypot((i + 0.5) * cw - p.x, (j + 0.5) * ch - p.y) / radius;
      if (d >= 1) continue;
      const f = Math.pow(1 - d, 2.6) * strength;
      const k = (j * cols + i) * 3;
      rgb[k] += color[0] * f;
      rgb[k + 1] += color[1] * f;
      rgb[k + 2] += color[2] * f;
    }
  }
}

function carLights(grid, rgb, view, eye, car) {
  if (theme.day) return;
  const toward = (eye[0] - car.x) / Math.hypot(eye[0] - car.x, eye[2] - car.z || 0.01);
  const front = toward > 0;
  for (const side of [-0.56, 0.56]) {
    const p = view.project(car.x + (front ? 2.1 : -2.1), 0.64, car.z + side);
    if (p.depth < 0.5) continue;
    const r = (0.62 / p.depth) * view.unit;
    bloom(grid, rgb, p, r, front ? [236, 250, 244] : [255, 84, 68], Math.pow(Math.abs(toward), 2) * 0.62);
  }
}

const SILVER = [206, 220, 217];
const LINE_DAY = [255, 255, 255];
const KERB_DAY = [226, 233, 231];
const RED = [214, 74, 62];

/* --------------------------------------------------------------------------
   Login: the car on a night road, held by the detector
   -------------------------------------------------------------------------- */
export function detectedCarScene({ cx = 0.5, cy = 0.5, zoom = 1.1 } = {}) {
  const hd = createHdRenderer();
  let look = 0;
  return {
    start: 2,
    followsPointer: true,
    render(ctx, grid, t, palette, fontFamily, font, pointer) {
      hd.resize(grid, deviceScale());
      const rgb = hd.colours();
      look += (pointer.x * 0.35 - look) * 0.08;
      const yaw = 0.72 + Math.sin(t * 0.22) * 0.34 + look;
      const travel = t * 5;
      const car = { x: 0, z: 0, paint: SILVER };
      const eye = [Math.cos(yaw) * 6.6, 2.05, Math.sin(yaw) * 6.6];
      const stacked = grid.w < 640;
      const view = renderWorld(grid, rgb, {
        eye, target: [0, 0.6, 0], zoom, cx, cy, car,
        ground(gx, gz, dist) {
          const side = Math.abs(gz);
          const aa = dist * 0.005;
          if (side > 3.4) grass(gx + travel, gz); else asphalt(gx + travel, gz);
          if (side < 2.5 + 0.09 + aa && side > 2.5 - 0.09 - aa && (((gx + travel) % 4) + 4) % 4 < 2.4) put(...pick(LINE_DAY, [222, 234, 230]));
          if (Math.abs(side - 3.4) < 0.1 + aa) put(...pick(KERB_DAY, [140, 158, 153]));
        },
        // Quiet behind the headline
        shade: (u, v) => (stacked
          ? pick(0.16, 0.3) + pick(0.84, 0.7) * smooth(0.32, 0.44, v)
          : (1 - pick(0.84, 0.72) * (1 - smooth(0.42, 0.72, u)) * (1 - smooth(0.26, 0.42, v))) * (0.4 + 0.6 * smooth(0.05, 0.14, v))),
      });
      carLights(grid, rgb, view, eye, car);
      hd.draw(ctx, grid, font);
      if (view.box) drawBox(ctx, view.box, palette.mint, 'Car 96.4%', palette.ink, fontFamily, true);
    },
  };
}

/* --------------------------------------------------------------------------
   CAM-01: pole camera, inbound car crossing the trigger line
   -------------------------------------------------------------------------- */
export function roadCameraScene({ plate = 'MDE 4582' } = {}) {
  const LINE = -10.5;
  const hd = createHdRenderer();
  return {
    start: 3.4,
    render(ctx, grid, t, palette, fontFamily, font) {
      hd.resize(grid, deviceScale());
      const rgb = hd.colours();
      const car = { x: -20 + ((t % 5.4) / 5.4) * 12.6, z: -1.7, paint: SILVER };
      const crossed = car.x + 2.1 > LINE;
      const eye = [0, 3.5, 1.7];
      const view = renderWorld(grid, rgb, {
        eye, target: [-9.4, 0.4, -1.25], zoom: 1.2, car,
        ground(gx, gz, dist) {
          const wide = dist * 0.007;
          if (gz < -4.4 || gz > 3.8) grass(gx, gz); else asphalt(gx, gz);
          if (Math.abs(gz + 4.4) < 0.1 + wide || Math.abs(gz - 3.8) < 0.1 + wide) put(...pick(LINE_DAY, [212, 226, 222]));
          if (Math.abs(gz + 0.1) < 0.07 + wide * 0.8 && ((gx % 3) + 3) % 3 < 1.8) put(...pick(LINE_DAY, [212, 226, 222]));
          if (gz > -4.4 && gz < 3.8) {
            const d = Math.abs(gx - LINE);
            const core = 0.07 + dist * dist * 0.002;
            if (d < core) put(...pick([206, 48, 34], [255, 122, 107]));
            else if (d < 1.7) {
              const k = Math.pow(1 - d / 1.7, 2) * (crossed ? 0.75 : 0.34);
              if (theme.day) mix(230, 96, 80, k * 0.8); else add(255, 84, 68, k);
            }
          }
        },
      });
      carLights(grid, rgb, view, eye, car);
      hd.draw(ctx, grid, font);

      if (!view.box) return;
      const color = crossed ? palette.danger : palette.mint;
      const top = Math.max(view.box.y, 70);
      const rect = { ...view.box, y: top, h: Math.max(24, view.box.y + view.box.h - top) };
      drawBox(ctx, rect, color, 'Car · 96.4% YOLOv8n', palette.ink, fontFamily);
      if (crossed) drawTag(ctx, plate, rect.x, Math.min(rect.y + rect.h + 6, grid.h - 104), palette.paper, palette.ink, fontFamily, 12);
    },
  };
}

/* --------------------------------------------------------------------------
   Still of one offending car, for the incident card and the evidence dialog
   -------------------------------------------------------------------------- */
export function citationScene({ zoom = 1, yaw = 0.8, tag, plate, cy = 0.52 } = {}) {
  const hd = createHdRenderer();
  return {
    render(ctx, grid, t, palette, fontFamily, font) {
      hd.resize(grid, deviceScale());
      const rgb = hd.colours();
      const car = { x: 0, z: 0, paint: RED };
      const eye = [Math.cos(yaw) * 6.4, 2.3, Math.sin(yaw) * 6.4];
      const view = renderWorld(grid, rgb, {
        eye, target: [0, 0.6, 0], zoom, cy, car,
        ground(gx, gz, dist) {
          const side = Math.abs(gz);
          if (side > 3.2) grass(gx, gz); else asphalt(gx, gz);
          if (Math.abs(side - 2.3) < 0.08 + dist * 0.005) put(...pick(LINE_DAY, [212, 226, 222]));
        },
      });
      carLights(grid, rgb, view, eye, car);
      hd.draw(ctx, grid, font);
      if (!view.box) return;
      drawBox(ctx, view.box, palette.danger, tag, palette.ink, fontFamily);
      if (plate) drawTag(ctx, plate, view.box.x, Math.min(view.box.y + view.box.h + 6, grid.h - 22), palette.paper, palette.ink, fontFamily, 12);
    },
  };
}

/* --------------------------------------------------------------------------
   Overview cards. Pictures run edge to edge and go quiet under the card text.
   -------------------------------------------------------------------------- */
const FOCUS = 0.77; // where the subject stands across the card
const cardShade = (u) => pick(0.08, 0.13) + pick(0.92, 0.87) * smooth(0.42, 0.66, u);

export function topDownCarScene() {
  const hd = createHdRenderer();
  return {
    start: 1.5,
    render(ctx, grid, t, palette, fontFamily, font) {
      hd.resize(grid, deviceScale());
      const rgb = hd.colours();
      const car = { x: -0.35, z: 0, paint: SILVER };
      const scan = 2.1 * Math.sin(t * 2.2) + car.x;
      const view = renderWorld(grid, rgb, {
        eye: [-0.01, 9, 0], target: [0, 0, 0], zoom: (grid.h * 0.98) / Math.min(grid.w, grid.h * 1.5), cx: FOCUS, car,
        shade: cardShade,
        ground(gx, gz) {
          const side = Math.abs(gz);
          if (side > 2.5) grass(gx, gz); else asphalt(gx, gz);
          if (Math.abs(side - 2.5) < 0.09) put(...pick(KERB_DAY, [150, 168, 163]));
          if (Math.abs(side - 1.75) < 0.07 && (((gx + t * 3) % 2) + 2) % 2 < 1.2) put(...pick(LINE_DAY, [222, 234, 230]));
        },
      });
      // The laser sweeps the length of the car
      const row = view.project(scan, 0.9, 0).y;
      for (let j = 0; j < grid.rows; j++) {
        const d = Math.abs((j + 0.5) * grid.ch - row) / grid.ch;
        if (d > 3) continue;
        for (let i = 0; i < grid.cols; i++) {
          if (Math.abs((i + 0.5) * grid.cw - grid.w * FOCUS) > grid.h * 0.27) continue;
          const k = (j * grid.cols + i) * 3;
          const f = d < 0.6 ? 1 : 0.4 * (1 - d / 3);
          if (theme.day) {
            rgb[k] += (214 - rgb[k]) * f; rgb[k + 1] += (52 - rgb[k + 1]) * f; rgb[k + 2] += (38 - rgb[k + 2]) * f;
          } else {
            rgb[k] += 255 * f; rgb[k + 1] += 70 * f; rgb[k + 2] += 56 * f;
          }
        }
      }
      hd.draw(ctx, grid, font);
      if (view.box) drawBox(ctx, view.box, palette.mint, '', palette.ink, fontFamily);
    },
  };
}

// A painted card: `still` once per size, `live` every frame, on a sheet 190 high.
function paintedCard(start, still, live, overlay) {
  const hd = createHdRenderer();
  let base = null;
  return {
    start,
    render(ctx, grid, t, palette, fontFamily, font) {
      const s = grid.h / 190;
      const width = grid.w / s;
      if (hd.resize(grid, deviceScale())) {
        base = document.createElement('canvas');
        base.width = Math.ceil(grid.w) + 8; // cover the grid's overhang
        base.height = Math.ceil(grid.h) + 8;
        const g = base.getContext('2d');
        g.scale(s, s);
        still(g, width + 10, width * FOCUS);
      }
      hd.sample(grid, (g) => {
        g.drawImage(base, 0, 0);
        g.save();
        g.scale(s, s);
        live(g, t, width, width * FOCUS);
        g.restore();
      }, cardShade);
      hd.draw(ctx, grid, font);
      overlay?.(ctx, s, width * FOCUS, palette, fontFamily);
    },
  };
}

function cardSky(g, width, horizon) {
  const sky = g.createLinearGradient(0, 0, 0, horizon);
  if (theme.day) {
    sky.addColorStop(0, 'rgb(156,201,212)');
    sky.addColorStop(1, 'rgb(238,246,243)');
    g.fillStyle = sky;
    g.fillRect(0, 0, width, 190);
    return;
  }
  sky.addColorStop(0, 'rgb(15,21,27)');
  sky.addColorStop(0.6, 'rgb(24,52,52)');
  sky.addColorStop(1, 'rgb(62,132,112)');
  g.fillStyle = sky;
  g.fillRect(0, 0, width, 190);
  const rnd = seeded(12);
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(226,242,236,${0.3 + rnd() * 0.5})`; g.fillRect(rnd() * width, rnd() * horizon * 0.6, 1.6, 1.6); }
}

// 35 km/h: the roadside sign, with headlights sweeping over it
export function speedZoneScene() {
  return paintedCard(0.9, (g, width, x) => {
    cardSky(g, width, 140);
    const rnd = seeded(3);
    for (let k = -20; k < width + 20; k += 26) tree(g, rnd, k, 148, 74 + rnd() * 38, 0.8, 1);
    poly(g, pick('rgb(138,182,140)', 'rgb(20,58,44)'), [[0, 142], [width, 142], [width, 190], [0, 190]]);
    poly(g, pick('rgb(164,174,174)', 'rgb(40,51,52)'), [[x - 150, 190], [x - 62, 142], [x - 52, 142], [x - 8, 190]]);
    line(g, pick('rgb(255,255,255)', 'rgb(214,228,224)'), 2.4, [[x - 150, 190], [x - 62, 142]]);
    line(g, pick('rgb(255,255,255)', 'rgb(214,228,224)'), 2.4, [[x - 8, 190], [x - 52, 142]]);
    for (let k = 0; k < 6; k++) crown(g, rnd, x - 40 + k * 26, 176 + (k % 2) * 8, 15, 7, 1, 1);
    line(g, pick('rgb(96,112,112)', 'rgb(150,168,164)'), 6, [[x, 92], [x, 182]]);
    line(g, 'rgb(232,242,239)', 2, [[x - 1.5, 92], [x - 1.5, 182]]);
  }, (g, t, width, x) => {
    const sweep = 0.5 + 0.5 * Math.sin(t * 1.8);
    if (!theme.day) glow(g, x, 68, 96, '190,238,220', 0.25 + 0.3 * sweep);
    g.fillStyle = pick('rgb(206,48,34)', 'rgb(236,96,80)');
    g.beginPath(); g.arc(x, 68, 50, 0, 7); g.fill();
    g.fillStyle = pick('rgb(255,255,255)', `rgb(${206 + 40 * sweep},${218 + 34 * sweep},${214 + 36 * sweep})`);
    g.beginPath(); g.arc(x, 68, 37, 0, 7); g.fill();
    if (!theme.day) glow(g, x - 57, 142, 16 + 10 * sweep, '240,252,246', 0.9);
  }, (ctx, s, x, palette, fontFamily) => {
    ctx.fillStyle = '#171a1f'; // black on white, like the real sign
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `500 ${42 * s}px ${fontFamily}`;
    ctx.fillText('35', x * s, 70 * s);
  });
}

// Cloud IoT: the edge mast sending only a few packets up to the cloud
export function edgeTowerScene() {
  return paintedCard(0.5, (g, width, x) => {
    cardSky(g, width, 150);
    const rnd = seeded(8);
    for (let k = -20; k < width + 20; k += 24) tree(g, rnd, k, 168, 54 + rnd() * 34, 0.75, 1);
    poly(g, pick('rgb(138,182,140)', 'rgb(22,62,47)'), [[0, 162], [width, 162], [width, 190], [0, 190]]);
    // Equipment hut
    poly(g, pick('rgb(190,202,199)', 'rgb(112,130,127)'), [[x + 26, 148], [x + 70, 148], [x + 70, 176], [x + 26, 176]]);
    line(g, pick('rgb(104,122,121)', 'rgb(214,228,224)'), 3, [[x + 23, 148], [x + 73, 148]]);
    poly(g, pick('rgb(70,98,104)', 'rgb(226,206,140)'), [[x + 33, 155], [x + 46, 155], [x + 46, 163], [x + 33, 163]]);
    poly(g, pick('rgb(60,76,78)', 'rgb(18,26,26)'), [[x + 54, 156], [x + 64, 156], [x + 64, 176], [x + 54, 176]]);
    // Lattice mast
    for (const side of [-1, 1]) line(g, pick('rgb(74,90,92)', 'rgb(220,232,229)'), 3, [[x + side * 20, 178], [x + side * 3, 84]]);
    for (let k = 0; k < 6; k++) {
      const y = 178 - k * 16;
      const half = lerp(20, 3, (178 - y) / 94);
      const next = lerp(20, 3, (194 - y) / 94);
      line(g, pick('rgb(112,128,128)', 'rgb(150,168,164)'), 1.6, [[x - half, y], [x + next, y - 16]]);
      line(g, pick('rgb(112,128,128)', 'rgb(150,168,164)'), 1.6, [[x + half, y], [x - next, y - 16]]);
    }
    line(g, pick('rgb(74,90,92)', 'rgb(236,246,243)'), 3, [[x, 86], [x, 72]]);
    // Cloud, lit from below by the uplink
    for (const [dx, dy, r, v] of [[-34, 40, 18, 168], [34, 40, 19, 168], [-14, 30, 23, 206], [14, 27, 25, 226], [0, 42, 22, 190]]) {
      g.fillStyle = pick(`rgb(${v + 24},${v + 28},${v + 27})`, `rgb(${v},${v + 14},${v + 10})`);
      g.beginPath(); g.arc(x + dx, dy, r, 0, 7); g.fill();
    }
    glow(g, x, 58, 52, pick('1,141,107', '47,184,146'), pick(0.5, 0.75));
  }, (g, t, width, x) => {
    for (let i = 0; i < 3; i++) {
      const p = (t * 0.45 + i / 3) % 1;
      g.strokeStyle = `rgba(${pick('1,120,92', '80,232,180')},${0.95 * (1 - p)})`;
      g.lineWidth = 3;
      for (const turn of [0, Math.PI]) { g.beginPath(); g.arc(x, 78, 12 + p * 38, turn - 0.62, turn + 0.62); g.stroke(); }
      glow(g, x, 74 - ((t * 0.8 + i / 3) % 1) * 26, 8, pick('1,120,92', '190,255,228'), 0.95);
    }
    glow(g, x, 72, 10, pick('206,48,34', '255,110,94'), 0.5 + 0.5 * Math.sin(t * 4));
  });
}
