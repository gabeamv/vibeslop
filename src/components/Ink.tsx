import { dripPath, splatPath } from "@/lib/ink";

type SplatProps = {
  seed: number;
  color: string;
  className?: string;
  gloss?: boolean;
};

export function Splat({ seed, color, className = "", gloss = true }: SplatProps) {
  return (
    <svg
      viewBox="-185 -185 370 370"
      aria-hidden="true"
      className={`pointer-events-none overflow-visible ${className}`}
    >
      <path d={splatPath(seed)} fill={color} />
      {gloss && (
        <g fill="none" stroke="#fff" strokeLinecap="round" strokeWidth="9" opacity=".6">
          <path d="M-46 -14A48 48 0 0 1 -16 -44" />
          <path d="M0 -49h1" />
        </g>
      )}
    </svg>
  );
}

/** Sits at the top of a section, in the color of the section above it. */
export function Drips({ seed, color }: { seed: number; color: string }) {
  return (
    <svg
      viewBox="0 0 1600 220"
      aria-hidden="true"
      className="drips pointer-events-none absolute -top-px left-0 w-[max(100%,1100px)] max-w-none"
    >
      <path d={dripPath(seed, 1600, 140)} fill={color} />
    </svg>
  );
}
