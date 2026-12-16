"use client";

import { useEffect, useRef } from "react";
import { splatPath, turfs } from "@/lib/ink";

const SVG = "http://www.w3.org/2000/svg";
const COLORS = turfs.flatMap((t) => [t.ground, t.ink]);

/** Every click outside the hero leaves a splat that fades out. */
export function ClickSplats() {
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let count = 0;
    const onDown = (e: PointerEvent) => {
      if ((e.target as Element).closest("[data-turf]")) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const size = 150 + Math.random() * 130;
      const svg = document.createElementNS(SVG, "svg");
      svg.setAttribute("viewBox", "-185 -185 370 370");
      svg.style.cssText = `position:absolute;width:${size}px;left:${e.clientX - size / 2}px;top:${e.clientY - size / 2}px`;
      const path = document.createElementNS(SVG, "path");
      path.setAttribute("d", splatPath(100 + (count % 20)));
      path.setAttribute("fill", COLORS[(count * 3 + 1) % COLORS.length]);
      svg.append(path);
      layer.current?.append(svg);
      count++;

      const spin = `rotate(${Math.random() * 360}deg)`;
      svg.animate(
        [
          { transform: `${spin} scale(0)`, opacity: 1, easing: "cubic-bezier(.2,1.6,.4,1)" },
          { transform: `${spin} scale(1)`, opacity: 1, offset: 0.3 },
          { transform: `${spin} scale(1)`, opacity: 1, offset: 0.65 },
          { transform: `${spin} scale(1.05)`, opacity: 0 },
        ],
        { duration: 850 },
      ).onfinish = () => svg.remove();
    };
    window.addEventListener("pointerdown", onDown);
    return () => window.removeEventListener("pointerdown", onDown);
  }, []);

  return (
    <div
      ref={layer}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    />
  );
}
