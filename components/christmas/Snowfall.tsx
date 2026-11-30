"use client";
import { useEffect, useRef } from "react";
import { cn } from "@/libs/utils";
import { MOTION_EVENT } from "@/libs/motion";

type Flake = {
  x: number;
  y: number;
  size: number; // sprite diameter in CSS px
  speed: number; // px per second
  amp: number; // sway amplitude px
  freq: number; // sway rad per second
  phase: number;
  alpha: number;
  gold: boolean;
};

const SPRITE = 64;

function makeSprite(rgb: string, soft: boolean): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = c.height = SPRITE;
  const g = c.getContext("2d");
  if (!g) return c;
  const m = SPRITE / 2;
  const grad = g.createRadialGradient(m, m, 0, m, m, m);
  if (soft) {
    grad.addColorStop(0, `rgba(${rgb},0.9)`);
    grad.addColorStop(0.35, `rgba(${rgb},0.45)`);
    grad.addColorStop(1, `rgba(${rgb},0)`);
  } else {
    grad.addColorStop(0, `rgba(${rgb},1)`);
    grad.addColorStop(0.55, `rgba(${rgb},0.9)`);
    grad.addColorStop(1, `rgba(${rgb},0)`);
  }
  g.fillStyle = grad;
  g.fillRect(0, 0, SPRITE, SPRITE);
  return c;
}

/**
 * A faint, slow snowfall behind content. Fills its positioned parent.
 * Pauses off-screen / when the tab is hidden; draws a single static frame
 * under prefers-reduced-motion or the site's motion toggle.
 */
export default function Snowfall({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const parent = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !parent || !ctx) return;

    const white = makeSprite("255,250,240", false);
    const gold = makeSprite("229,203,130", true);
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");

    let w = 0;
    let h = 0;
    let dpr = 1;
    let flakes: Flake[] = [];
    let raf = 0;
    let last = 0;
    let onScreen = true;

    const rand = (a: number, b: number) => a + Math.random() * (b - a);

    const seed = () => {
      const area = w * h;
      const perFlake = w < 640 ? 9500 : 7000;
      const count = Math.min(140, Math.round(area / perFlake));
      flakes = Array.from({ length: count }, () => {
        const depth = Math.random(); // 0 far .. 1 near
        const big = Math.random() < 0.18;
        const size = big ? rand(9, 16) : rand(2, 3.8) * (0.7 + depth * 0.6);
        return {
          x: rand(0, w),
          y: rand(0, h),
          size,
          speed: big ? rand(12, 20) : rand(8, 18) + depth * 10,
          amp: rand(6, 20),
          freq: rand(0.25, 0.6),
          phase: rand(0, Math.PI * 2),
          alpha: big ? rand(0.18, 0.3) : rand(0.3, 0.7) * (0.55 + depth * 0.45),
          gold: big,
        };
      });
    };

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      w = Math.max(0, Math.round(rect.width));
      h = Math.max(0, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      seed();
      draw(performance.now() / 1000);
    };

    const draw = (t: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        const x = f.x + Math.sin(t * f.freq + f.phase) * f.amp;
        ctx.globalAlpha = f.alpha;
        const s = f.gold ? f.size * 1.6 : f.size;
        ctx.drawImage(f.gold ? gold : white, x - s / 2, f.y - s / 2, s, s);
      }
      ctx.globalAlpha = 1;
    };

    const staticMode = () =>
      mql.matches || document.documentElement.dataset.motion === "paused";

    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      for (const f of flakes) {
        f.y += f.speed * dt;
        if (f.y - f.size > h) {
          f.y = -f.size;
          f.x = rand(0, w);
        }
      }
      draw(now / 1000);
      raf = requestAnimationFrame(tick);
    };

    const sync = () => {
      stop();
      if (staticMode()) {
        draw(0);
        return;
      }
      if (!onScreen || document.hidden) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };

    const ro = new ResizeObserver(() => {
      resize();
      sync();
    });
    ro.observe(parent);

    const io = new IntersectionObserver((entries) => {
      onScreen = entries[entries.length - 1]?.isIntersecting ?? true;
      sync();
    });
    io.observe(canvas);

    document.addEventListener("visibilitychange", sync);
    window.addEventListener(MOTION_EVENT, sync);
    mql.addEventListener("change", sync);

    resize();
    sync();

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener(MOTION_EVENT, sync);
      mql.removeEventListener("change", sync);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}
    />
  );
}
