"use client";

import { useEffect, useRef } from "react";
import { getArticleTheme, hashSlug, hexToRgb } from "@/lib/article-theme";

// 4x4 ordered-dither matrix: gives the halftone / pixel-grid texture.
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const TAU = Math.PI * 2;

// Deterministic 0..1 value per (seed, index) so every article gets its own terrain.
function rand(seed, index) {
  let value = Math.imul(seed ^ Math.imul(index + 1, 0x9e3779b1), 0x85ebca6b);
  value ^= value >>> 13;
  value = Math.imul(value, 0xc2b2ae35);
  value ^= value >>> 16;
  return (value >>> 0) / 4294967296;
}

function buildTerrain(seed) {
  const waves = (offset, base, amps) => ({
    base,
    slope: (rand(seed, offset) - 0.5) * 0.3,
    layers: amps.map((amp, i) => ({
      amp,
      freq: [0.9, 2.1, 4.6][i] * (0.85 + rand(seed, offset + 1 + i) * 0.4),
      phase: rand(seed, offset + 10 + i),
      drift: (rand(seed, offset + 20 + i) > 0.5 ? 1 : -1) * [0.012, 0.009, 0.016][i],
    })),
  });
  return { ridge: waves(0, 0.6, [0.13, 0.07, 0.03]), ghost: waves(40, 0.3, [0.1, 0.06, 0.025]) };
}

function sample(curve, x, t) {
  let y = curve.base + (x - 0.5) * curve.slope;
  for (const layer of curve.layers) {
    y += layer.amp * Math.sin(TAU * (x * layer.freq + layer.phase + t * layer.drift));
  }
  return y;
}

export function ArticleHero({ slug }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const context = canvas.getContext("2d");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const seed = hashSlug(slug);
    const terrain = buildTerrain(seed);
    const [r, g, b] = hexToRgb(getArticleTheme(slug).accent);
    let visible = true;
    let frame = 0;
    let lastDraw = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const draw = (time = 0) => {
      if (!width || !height) return;
      const dark = document.documentElement.classList.contains("dark");
      const mix = dark ? 0.3 : 0;
      const color = [r, g, b].map((v) => Math.round(v + (255 - v) * mix)).join(", ");
      const t = reducedMotion.matches ? 0 : time * 0.001;
      const cell = width < 520 ? 5 : 6;
      const cols = Math.ceil(width / cell);
      const rows = Math.ceil(height / cell);
      context.clearRect(0, 0, width, height);

      const ridge = new Float32Array(cols);
      const ghost = new Float32Array(cols);
      for (let c = 0; c < cols; c += 1) {
        const x = c / (cols - 1);
        ridge[c] = sample(terrain.ridge, x, t);
        ghost[c] = sample(terrain.ghost, x, t);
      }

      for (let row = 0; row < rows; row += 1) {
        const y = row / (rows - 1);
        for (let col = 0; col < cols; col += 1) {
          const dr = y - ridge[col];
          const dg = y - ghost[col];
          let level = dr >= 0 ? 0.74 + 0.36 * Math.min(1, dr / 0.28) : 0.74 * Math.exp(dr / 0.17);
          const ghostLevel = dg >= 0 ? 0.42 + 0.1 * Math.min(1, dg / 0.2) : 0.42 * Math.exp(dg / 0.09);
          level = Math.max(level, ghostLevel, 0.1);
          const threshold = (BAYER[(row & 3) * 4 + (col & 3)] + 0.5) / 16;
          if (level <= threshold) continue;
          const size = cell * Math.min(0.88, 0.5 + 0.34 * level);
          context.fillStyle = `rgba(${color}, ${Math.min(0.95, 0.55 + 0.4 * level)})`;
          context.fillRect(col * cell, row * cell, size, size);
        }
      }
    };

    const tick = (time) => {
      if (!visible || reducedMotion.matches) {
        frame = 0;
        return;
      }
      if (!lastDraw || time - lastDraw > 66) {
        draw(time);
        lastDraw = time;
      }
      frame = window.requestAnimationFrame(tick);
    };
    const start = () => {
      if (visible && !reducedMotion.matches && !frame) frame = window.requestAnimationFrame(tick);
    };
    const stop = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    const resizeObserver = new ResizeObserver(() => {
      resize();
      draw(performance.now());
    });
    const themeObserver = new MutationObserver(() => draw(performance.now()));
    const onMotionChange = () => {
      draw(performance.now());
      if (reducedMotion.matches) stop();
      else start();
    };

    resize();
    draw();
    observer.observe(canvas);
    resizeObserver.observe(canvas);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    reducedMotion.addEventListener("change", onMotionChange);
    start();
    return () => {
      observer.disconnect();
      resizeObserver.disconnect();
      themeObserver.disconnect();
      reducedMotion.removeEventListener("change", onMotionChange);
      stop();
    };
  }, [slug]);

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden sm:aspect-[2/1]">
      <canvas ref={canvasRef} className="absolute inset-0 size-full" aria-hidden="true" />
    </div>
  );
}
