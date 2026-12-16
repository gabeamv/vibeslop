/** Every ink shape on the site is generated here, from a seed. */

export const INK = "#150833";

/** Team colors. `ground` floods the section, `ink` is the rival splatter. */
export const turfs = [
  { ground: "#e2ff1f", ink: "#ff2a8d" },
  { ground: "#ff4fa3", ink: "#1ff2dc" },
  { ground: "#ff8412", ink: "#4a22ff" },
  { ground: "#17e3b5", ink: "#8a25ff" },
  { ground: "#3fc4ff", ink: "#ff6a00" },
];

export const turfFor = (index: number) => turfs[index % turfs.length];

export function rng(seed: number) {
  let a = seed * 7919 + 13;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const n = (v: number) => Math.round(v * 10) / 10;

/** A splat centred on 0,0 with a body radius of about 70 and arms out to 180. */
export function splatPath(seed: number, arms = 11) {
  const rand = rng(seed);
  const points: [number, number][] = [];
  const add = (angle: number, r: number) =>
    points.push([Math.cos(angle) * r * 100, Math.sin(angle) * r * 100]);

  const span = (Math.PI * 2) / arms;
  for (let i = 0; i < arms; i++) {
    const a = i * span + (rand() - 0.5) * span * 0.35;
    add(i * span - span / 2, 0.6 + rand() * 0.1);
    if (rand() < 0.55) {
      const length = 1.1 + rand() * 0.55;
      const bulb = 0.08 + rand() * 0.06;
      add(a - 0.09, 0.82);
      add(a - bulb / length, length - bulb);
      add(a, length + bulb * 0.4);
      add(a + bulb / length, length - bulb);
      add(a + 0.09, 0.82);
    } else {
      add(a, 0.84 + rand() * 0.16);
    }
  }

  // Closed Catmull-Rom spline through the points, as cubic beziers.
  const at = (i: number) => points[(i + points.length) % points.length];
  let d = `M${n(points[0][0])} ${n(points[0][1])}`;
  for (let i = 0; i < points.length; i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    const c1 = `${n(p1[0] + (p2[0] - p0[0]) / 6)} ${n(p1[1] + (p2[1] - p0[1]) / 6)}`;
    const c2 = `${n(p2[0] - (p3[0] - p1[0]) / 6)} ${n(p2[1] - (p3[1] - p1[1]) / 6)}`;
    d += `C${c1} ${c2} ${n(p2[0])} ${n(p2[1])}`;
  }
  d += "Z";

  // Loose droplets.
  for (let i = 0; i < 7; i++) {
    const a = rand() * Math.PI * 2;
    const dist = 115 + rand() * 65;
    const r = n(3 + rand() * 9);
    const x = n(Math.cos(a) * dist - r);
    const y = n(Math.sin(a) * dist);
    d += `M${x} ${y}a${r} ${r} 0 1 1 ${r * 2} 0a${r} ${r} 0 1 1 ${-r * 2} 0Z`;
  }
  return d;
}

/** Ink running down from a flat top edge. */
export function dripPath(seed: number, width: number, maxLength: number) {
  const rand = rng(seed);
  let d = "M0 0V34";
  let x = 0;
  while (true) {
    const w = n(22 + rand() * 46);
    const gap = n(18 + rand() * 46);
    const length = n(8 + rand() ** 2 * maxLength);
    d += `v${length}a${w / 2} ${w / 2} 0 0 0 ${w} 0v${-length}`;
    if (x + w >= width) break;
    d += `a${gap / 2} ${gap / 2} 0 0 1 ${gap} 0`;
    x += w + gap;
  }
  return `${d}V0Z`;
}
