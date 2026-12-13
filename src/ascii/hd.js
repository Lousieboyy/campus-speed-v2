// HD ASCII: turns a painted picture into characters that keep its colour and edges.
// Every cell gets a glyph for its density, a colour for its brightness, and a faint
// tinted backing, so a small character grid still carries a full tonal picture.
// Only cells that changed since the last frame are repainted.

const RAMP = " .'`:,-~=+\"|iloxpdb8#@";
const EDGES = ['|', '/', '-', '\\'];
const EXPOSURE = 1.32;
const SX = 2; // source samples across a cell
const SY = 3; // and down

export function createHdRenderer() {
  let key = '';
  let source; let sctx;
  let sheet; let out;
  let lum; let prev; let rgb;

  const resize = (grid, dpr) => {
    const next = [grid.cols, grid.rows, grid.w, grid.h, dpr].join();
    if (next === key) return false;
    key = next;
    source = document.createElement('canvas');
    source.width = grid.cols * SX;
    source.height = grid.rows * SY;
    sctx = source.getContext('2d', { willReadFrequently: true });
    sheet = document.createElement('canvas');
    sheet.width = Math.round(grid.w * dpr);
    sheet.height = Math.round(grid.h * dpr);
    out = sheet.getContext('2d');
    out.setTransform(dpr, 0, 0, dpr, 0, 0);
    lum = new Float32Array(grid.cols * grid.rows);
    rgb = new Float32Array(grid.cols * grid.rows * 3);
    prev = new Int32Array(grid.cols * grid.rows).fill(-1);
    return true;
  };

  // Fills the cell colours from a 2D painting. `paintSource` draws in CSS pixels.
  const sample = (grid, paintSource, shade) => {
    const { cols, rows, cw, ch } = grid;
    sctx.setTransform(SX / cw, 0, 0, SY / ch, 0, 0);
    paintSource(sctx);
    const px = sctx.getImageData(0, 0, source.width, source.height).data;

    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        let r = 0; let g = 0; let b = 0;
        for (let j = 0; j < SY; j++) {
          let i = ((y * SY + j) * source.width + x * SX) * 4;
          for (let k = 0; k < SX; k++, i += 4) { r += px[i]; g += px[i + 1]; b += px[i + 2]; }
        }
        const k = y * cols + x;
        const f = (shade(x / cols, y / rows) * EXPOSURE) / (SX * SY);
        rgb[k * 3] = r * f;
        rgb[k * 3 + 1] = g * f;
        rgb[k * 3 + 2] = b * f;
      }
    }
  };

  // Turns the cell colours into characters and shows them on `ctx`.
  const draw = (ctx, grid, font) => {
    const { cols, rows, cw, ch } = grid;
    for (let i = 0; i < rgb.length; i++) if (rgb[i] > 255) rgb[i] = 255;
    for (let k = 0; k < lum.length; k++) lum[k] = (0.3 * rgb[k * 3] + 0.59 * rgb[k * 3 + 1] + 0.11 * rgb[k * 3 + 2]) / 255;

    out.font = font;
    out.textBaseline = 'middle';
    out.textAlign = 'left';
    const last = RAMP.length - 1;
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const k = y * cols + x;
        const l = lum[k];
        let glyph = Math.min(last, Math.floor(Math.pow(l, 0.62) * last + 0.2));

        // Strong local contrast: draw the edge itself instead of its density.
        if (x > 0 && y > 0 && x < cols - 1 && y < rows - 1) {
          const gx = lum[k + 1] - lum[k - 1];
          const gy = (lum[k + cols] - lum[k - cols]) * 0.8;
          if (gx * gx + gy * gy > 0.045) {
            const turn = Math.round((Math.atan2(gy, gx) / Math.PI) * 4 + 8) % 4;
            glyph = 100 + turn;
          }
        }

        const peak = Math.max(rgb[k * 3], rgb[k * 3 + 1], rgb[k * 3 + 2], 1);
        const gain = (54 + 201 * Math.pow(peak / 255, 0.6)) / peak;
        const q = (v) => Math.min(31, Math.round((v * gain + 6) / 8));
        const r = q(rgb[k * 3]);
        const g = q(rgb[k * 3 + 1]);
        const b = q(rgb[k * 3 + 2]);
        const back = Math.min(15, Math.round(peak / 17));
        const id = (glyph << 19) | (back << 15) | (r << 10) | (g << 5) | b;
        if (id === prev[k]) continue;
        prev[k] = id;

        const left = x * cw;
        const top = y * ch;
        // Opaque backing from the ink up, so the darkest areas blend into the page.
        const a = peak > 235 ? 0.6 : 0.44;
        out.fillStyle = `rgb(${14 + rgb[k * 3] * a | 0},${17 + rgb[k * 3 + 1] * a | 0},${21 + rgb[k * 3 + 2] * a | 0})`;
        out.fillRect(left, top, cw + 0.4, ch + 0.4);
        const char = glyph >= 100 ? EDGES[glyph - 100] : RAMP[glyph];
        if (char !== ' ') {
          out.fillStyle = `rgb(${r * 8},${g * 8},${b * 8})`;
          out.fillText(char, left, top + ch / 2);
        }
      }
    }
    ctx.clearRect(0, 0, grid.w, grid.h);
    ctx.drawImage(sheet, 0, 0, grid.w, grid.h);
  };

  return { resize, sample, draw, colours: () => rgb };
}
