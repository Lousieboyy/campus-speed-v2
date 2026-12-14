import React, { useEffect, useRef } from 'react';
import { readPalette } from './engine';

const FONT = '"DM Mono", ui-monospace, Consolas, monospace';
const MAX_CELLS = 46000;

/**
 * Renders a scene as live ASCII on a canvas.
 *  scene  created by one of the factories in ./scenes (create it once, outside render)
 *  size   glyph size in px
 *  play   'always' | 'hover' (runs while the parent button is hovered or focused) | 'never'
 *  label  text alternative; without it the canvas is decorative
 *
 * Nothing animates when it is off screen or when the viewer prefers reduced motion.
 */
export default function AsciiField({ scene, size = 11, leading = 1.05, fps = 14, play = 'always', label, className = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    let palette = readPalette(canvas);
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    const trigger = play === 'hover' ? canvas.closest('button') : null;
    const pointer = { x: 0, y: 0 };
    const interval = 1000 / fps;

    let grid = null;
    let font = '';
    let raf = 0;
    let last = 0;
    let clock = scene.start || 0;
    let visible = false;
    let active = play === 'always';
    let disposed = false;

    const layout = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) { grid = null; return; }
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      let px = size;
      let cw; let ch; let cols; let rows;
      for (;;) {
        font = `400 ${px}px ${FONT}`;
        ctx.font = font;
        cw = ctx.measureText('8888888888').width / 10;
        ch = px * leading;
        cols = Math.ceil(w / cw);
        rows = Math.ceil(h / ch);
        if (cols * rows <= MAX_CELLS) break;
        px += 1;
      }
      grid = { cols, rows, cw, ch, w, h };
    };

    const draw = () => {
      if (!grid) return;
      scene.render(ctx, grid, clock, palette, FONT, font, pointer);
    };

    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      const delta = now - last;
      if (delta < interval) return;
      last = now;
      clock += Math.min(delta, 100) / 1000;
      draw();
    };

    const sync = () => {
      const run = visible && active && !still.matches && !disposed;
      if (run && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
      if (!run && raf) { cancelAnimationFrame(raf); raf = 0; }
    };

    const redraw = () => { if (!disposed) { layout(); draw(); } };

    const onEnter = () => { active = true; sync(); };
    const onLeave = () => { active = false; sync(); };
    const onMove = (e) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };

    // Repaint for the other theme, including scenes that are paused or off screen.
    const themeWatch = new MutationObserver(() => { palette = readPalette(canvas); redraw(); });
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    const ro = new ResizeObserver(redraw);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    io.observe(canvas);
    still.addEventListener('change', sync);
    trigger?.addEventListener('pointerenter', onEnter);
    trigger?.addEventListener('pointerleave', onLeave);
    trigger?.addEventListener('focus', onEnter);
    trigger?.addEventListener('blur', onLeave);
    if (scene.followsPointer) window.addEventListener('pointermove', onMove, { passive: true });

    // Cell width comes from the font, so measure again once it has loaded.
    document.fonts?.load(`11px "DM Mono"`).then(redraw, () => {});
    scene.ready?.then(redraw, () => {});

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      themeWatch.disconnect();
      io.disconnect();
      still.removeEventListener('change', sync);
      trigger?.removeEventListener('pointerenter', onEnter);
      trigger?.removeEventListener('pointerleave', onLeave);
      trigger?.removeEventListener('focus', onEnter);
      trigger?.removeEventListener('blur', onLeave);
      window.removeEventListener('pointermove', onMove);
    };
  }, [scene, size, leading, fps, play]);

  return (
    <canvas
      ref={ref}
      className={`asciiField ${className}`}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    />
  );
}
