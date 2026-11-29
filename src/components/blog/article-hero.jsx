"use client";

import { useEffect, useRef } from "react";

function hashSlug(value) {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export function ArticleHero({ slug, label }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const context = canvas.getContext("2d");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = true;
    let frame = 0;
    let lastDraw = 0;
    let width = 0;
    let height = 0;
    const seed = hashSlug(slug);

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
      context.clearRect(0, 0, width, height);
      const dark = document.documentElement.classList.contains("dark");
      const ink = dark ? "124, 202, 255" : "28, 115, 172";
      const columns = Math.max(24, Math.floor(width / 24));
      const rows = Math.max(8, Math.floor(height / 23));
      const phase = reducedMotion.matches ? 0 : time * 0.00042;
      for (let row = 0; row <= rows; row += 1) {
        for (let column = 0; column <= columns; column += 1) {
          const x = (column / columns) * width;
          const baseY = (row / rows) * height;
          const waveA = Math.sin(column * 0.48 + row * 0.32 + phase * 7 + seed * 0.00001);
          const waveB = Math.cos(column * 0.19 - row * 0.55 - phase * 4 + seed * 0.00003);
          const y = baseY + (waveA + waveB) * 7;
          const energy = (waveA + waveB + 2) / 4;
          context.beginPath();
          context.arc(x, y, 0.8 + energy * 2.1, 0, Math.PI * 2);
          context.fillStyle = `rgba(${ink}, ${0.16 + energy * 0.55})`;
          context.fill();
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
      if (visible && !reducedMotion.matches && !frame) {
        frame = window.requestAnimationFrame(tick);
      }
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
    const resizeObserver = new ResizeObserver(() => { resize(); draw(performance.now()); });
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
    <div className="relative mx-auto mt-10 h-[250px] max-w-[1020px] overflow-hidden rounded-[1.6rem] border border-border/70 bg-muted/30 sm:h-[330px]">
      <canvas ref={canvasRef} className="absolute inset-0 size-full" aria-hidden="true" />
      <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 sm:inset-x-7 sm:bottom-7">
        <span className="rounded-full border border-border/70 bg-background/75 px-3 py-1.5 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground shadow-sm backdrop-blur-md">{label}</span>
        <span className="hidden font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted-foreground/70 sm:block">Field notes · {String(hashSlug(slug)).slice(0, 6)}</span>
      </div>
    </div>
  );
}
