"use client";

import { useEffect, useRef, useState } from "react";
import { splatPath } from "@/lib/ink";

const YOU = "#e2ff1f";
const SLOP = "#ff2a8d";
const COLS = 64;
const ROWS = 36;
const GROW_MS = 190;
const DRIP_MS = 900;

type Team = 1 | 2;
type Blob = {
  x: number;
  y: number;
  r: number;
  spin: number;
  shape: number;
  team: Team;
  born: number;
  drip: number;
  grown: boolean;
};

// Opening layout, as fractions of the hero: x, y, radius, team.
const OPENING: [number, number, number, Team][] = [
  [0.86, 0.2, 2.5, 2],
  [0.98, 0.55, 2.5, 2],
  [0.7, 0.92, 1.8, 2],
  [0.6, 0.12, 1.1, 2],
  [0.02, 0.88, 2.4, 1],
  [0.28, 0.98, 1.7, 1],
  [0.05, 0.14, 1.5, 1],
  [0.5, 0.72, 1, 1],
  [0.76, 0.56, 1.7, 1],
];

/** The hero: spray it with the pointer while a bot sprays back. */
export function TurfWar({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const hose = useRef<() => void>(() => {});
  const [score, setScore] = useState({ you: 0, slop: 0 });

  useEffect(() => {
    const section = root.current!;
    const el = canvas.current!;
    const ctx = el.getContext("2d")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const shapes = Array.from({ length: 12 }, (_, i) => new Path2D(splatPath(i + 40)));
    const owners = new Uint8Array(COLS * ROWS);

    let width = 0;
    let height = 0;
    let dpr = 1;
    let live: Blob[] = [];
    let frame = 0;
    let visible = true;
    let last: { x: number; y: number } | null = null;

    const drawSplat = (b: Blob, progress: number) => {
      const scale = (b.r / 100) * (1 - (1 - progress) ** 3) || 0.001;
      ctx.setTransform(dpr, 0, 0, dpr, b.x * dpr, b.y * dpr);
      ctx.save();
      ctx.rotate(b.spin);
      ctx.scale(scale, scale);
      ctx.fillStyle = b.team === 1 ? YOU : SLOP;
      ctx.fill(shapes[b.shape]);
      ctx.restore();
      if (progress === 1 && b.r > 34) {
        ctx.strokeStyle = "rgba(255,255,255,.65)";
        ctx.lineWidth = b.r * 0.08;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.arc(0, 0, b.r * 0.46, Math.PI * 1.08, Math.PI * 1.36);
        ctx.stroke();
      }
    };

    const drawDrip = (b: Blob, progress: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, b.x * dpr, b.y * dpr);
      ctx.strokeStyle = b.team === 1 ? YOU : SLOP;
      ctx.lineCap = "round";
      ctx.lineWidth = b.r * 0.2;
      ctx.beginPath();
      ctx.moveTo(b.r * 0.2, b.r * 0.4);
      ctx.lineTo(b.r * 0.2, b.r * 0.4 + b.drip * progress);
      ctx.stroke();
    };

    const tick = (now: number) => {
      live = live.filter((b) => {
        const age = now - b.born;
        // A grown splat is drawn once and then left alone, so newer ink stays on top.
        if (!b.grown) {
          const progress = Math.min(1, Math.max(0, age / GROW_MS));
          drawSplat(b, progress);
          b.grown = progress === 1;
          return !b.grown || b.drip > 0;
        }
        const run = Math.min(1, (age - GROW_MS) / DRIP_MS);
        drawDrip(b, run);
        return run < 1;
      });
      frame = live.length ? requestAnimationFrame(tick) : 0;
    };

    const tally = () => {
      let you = 0;
      let slop = 0;
      for (const owner of owners) {
        if (owner === 1) you++;
        else if (owner === 2) slop++;
      }
      const next = {
        you: Math.round((you / owners.length) * 100),
        slop: Math.round((slop / owners.length) * 100),
      };
      setScore((prev) => (prev.you === next.you && prev.slop === next.slop ? prev : next));
      return next;
    };

    const claim = (x: number, y: number, reach: number, team: Team) => {
      const cw = width / COLS;
      const ch = height / ROWS;
      const top = Math.max(0, Math.floor((y - reach) / ch));
      const left = Math.max(0, Math.floor((x - reach) / cw));
      for (let cy = top; cy < Math.min(ROWS, (y + reach) / ch); cy++)
        for (let cx = left; cx < Math.min(COLS, (x + reach) / cw); cx++)
          if (Math.hypot((cx + 0.5) * cw - x, (cy + 0.5) * ch - y) < reach)
            owners[cy * COLS + cx] = team;
    };

    const splat = (x: number, y: number, r: number, team: Team, instant = false) => {
      claim(x, y, r * 0.8, team);
      const blob: Blob = {
        x,
        y,
        r,
        team,
        spin: Math.random() * Math.PI * 2,
        shape: Math.floor(Math.random() * shapes.length),
        born: performance.now(),
        drip: r > 40 && Math.random() < 0.4 ? r * (0.9 + Math.random()) : 0,
        grown: false,
      };
      if (instant || still.matches) {
        drawSplat(blob, 1);
        if (blob.drip) drawDrip(blob, 1);
        return;
      }
      live.push(blob);
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const reset = () => {
      live = [];
      owners.fill(0);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, el.width, el.height);
      const unit = Math.max(Math.min(width, 1500), 620) / 10;
      for (const [x, y, r, team] of OPENING) splat(x * width, y * height, r * unit, team, true);
      tally();
    };
    hose.current = reset;

    const resize = new ResizeObserver(() => {
      if (section.clientWidth === width && section.clientHeight === height) return;
      width = section.clientWidth;
      height = section.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      el.width = width * dpr;
      el.height = height * dpr;
      reset();
    });
    resize.observe(section);

    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    seen.observe(section);

    const spray = (e: PointerEvent) => {
      const box = section.getBoundingClientRect();
      const x = e.clientX - box.left;
      const y = e.clientY - box.top;
      section.style.setProperty("--look-x", `${((x / width) * 2 - 1.4) * 8}px`);
      section.style.setProperty("--look-y", `${((y / height) * 2 - 1) * 8}px`);

      const pressed = e.type === "pointerdown";
      if (pressed && (e.target as Element).closest("a,button")) return;
      if (!pressed && last && Math.hypot(x - last.x, y - last.y) < 46) return;
      last = { x, y };
      splat(x, y, pressed ? 110 : 30 + Math.random() * 34, 1);
    };
    section.addEventListener("pointermove", spray);
    section.addEventListener("pointerdown", spray);

    const bot = window.setInterval(() => {
      const now = tally();
      const chilled = still.matches || "chill" in document.documentElement.dataset;
      // The slop gets lazy once it is winning, so there is always turf to take.
      if (!visible || chilled || document.hidden || now.slop > 48) return;
      let x = 0;
      let y = 0;
      for (let tries = 0; tries < 8; tries++) {
        x = Math.random();
        y = Math.random();
        if (owners[Math.floor(y * ROWS) * COLS + Math.floor(x * COLS)] !== 2) break;
      }
      splat(x * width, y * height, 45 + Math.random() * 65, 2);
    }, 650);

    return () => {
      cancelAnimationFrame(frame);
      window.clearInterval(bot);
      resize.disconnect();
      seen.disconnect();
      section.removeEventListener("pointermove", spray);
      section.removeEventListener("pointerdown", spray);
    };
  }, []);

  const share = (score.you / (score.you + score.slop || 1)) * 100;
  return (
    <section
      ref={root}
      id="top"
      data-turf
      className="relative isolate flex min-h-[max(100svh,640px)] touch-pan-y flex-col overflow-hidden bg-indigo select-none"
    >
      <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 -z-10 size-full" />
      {children}
      <div className="gutter relative z-20 flex flex-wrap items-center gap-3 pb-20">
        <div className="min-w-0 grow basis-60 rounded-full bg-ink p-2">
          <div className="flex h-9 overflow-hidden rounded-full text-sm font-extrabold whitespace-nowrap text-ink tabular-nums">
            <div
              className="flex min-w-24 items-center bg-lime px-4 transition-[width] duration-300"
              style={{ width: `${share}%` }}
            >
              You {score.you}%
            </div>
            <div className="flex min-w-24 grow items-center justify-end bg-pink px-4">
              Slop {score.slop}%
            </div>
          </div>
        </div>
        <button type="button" onClick={() => hose.current()} className="btn bg-white text-ink">
          Hose it down
        </button>
      </div>
    </section>
  );
}
