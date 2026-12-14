// Shared helpers for the ASCII scenes: theme colours and the detector overlay.

// Shared by every scene: pictures are painted for night or for day.
export const theme = { day: false };
export const pick = (day, night) => (theme.day ? day : night);

// Canvas cannot read CSS variables, so the tokens are resolved on mount and on theme change.
export function readPalette(el) {
  theme.day = document.documentElement.dataset.theme === 'light';
  const css = getComputedStyle(el);
  const v = (name) => css.getPropertyValue(name).trim();
  return { ink: v('--ink'), paper: v('--paper'), mint: v('--mint'), danger: v('--danger') };
}

export const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);

// Detection brackets around a pixel rectangle, with an optional tag above its left or right end.
export function drawBox(ctx, rect, color, tag, ink, fontFamily, tagRight = false) {
  const { x, y, w, h } = rect;
  const c = Math.min(16, w / 4, h / 4);
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (const [px, py, sx, sy] of [[x, y, 1, 1], [x + w, y, -1, 1], [x, y + h, 1, -1], [x + w, y + h, -1, -1]]) {
    ctx.moveTo(px + c * sx, py);
    ctx.lineTo(px, py);
    ctx.lineTo(px, py + c * sy);
  }
  ctx.stroke();
  if (!tag) return;
  ctx.font = `500 11px ${fontFamily}`;
  const left = tagRight ? x + w - ctx.measureText(tag).width - 12 : x;
  drawTag(ctx, tag, left, y - 24, color, ink, fontFamily);
}

export function drawTag(ctx, text, x, y, fill, ink, fontFamily, size = 11) {
  ctx.font = `500 ${size}px ${fontFamily}`;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  const w = ctx.measureText(text).width + 12;
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, size + 8);
  ctx.fillStyle = ink;
  ctx.fillText(text, x + 6, y + (size + 8) / 2 + 0.5);
}
