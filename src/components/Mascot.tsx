import { INK } from "@/lib/ink";

const BODY =
  "M200 62C292 62 344 130 346 222C347 268 352 292 372 320C388 344 372 366 348 358C332 352 326 362 326 384V420a20 20 0 0 1-40 0V396c0-18-24-18-24 0v58a23 23 0 0 1-46 0V402c0-18-26-18-26 0v24a19 19 0 0 1-38 0V400c0-20-24-20-24 0v10a18 18 0 0 1-36 0C92 372 72 354 52 360C28 366 14 344 30 320C50 292 54 266 55 222C58 130 108 62 200 62Z";
const BAND = "M52 214C44 92 116 26 200 26S356 92 348 214";

type Props = { color?: string; shade?: string; cans?: string; className?: string };

/** Slop: a blob of ink with headphones. Pupils follow --look-x / --look-y. */
export function Mascot({
  color = "#ff2a8d",
  shade = "#c90f74",
  cans = "#e2ff1f",
  className = "",
}: Props) {
  const clip = `slop-${color.slice(1)}`;
  return (
    <svg
      viewBox="0 0 400 490"
      role="img"
      aria-label="Slop, an ink blob wearing headphones"
      className={className}
    >
      <defs>
        <clipPath id={clip}>
          <path d={BODY} />
        </clipPath>
      </defs>
      <path d={BODY} fill={color} stroke={INK} strokeWidth="14" strokeLinejoin="round" />
      <g clipPath={`url(#${clip})`}>
        <path
          d="M330 60C350 220 300 330 180 352C120 362 60 350 10 330V500H400V60Z"
          fill={shade}
          opacity=".55"
        />
        <path
          d="M98 168C108 132 132 106 164 96"
          fill="none"
          stroke="#fff"
          strokeWidth="17"
          strokeLinecap="round"
          opacity=".85"
        />
        <circle cx="194" cy="89" r="8.5" fill="#fff" opacity=".85" />
      </g>

      <path d={BAND} fill="none" stroke={INK} strokeWidth="38" />
      <path d={BAND} fill="none" stroke={cans} strokeWidth="16" />
      {[14, 326].map((x) => (
        <g key={x}>
          <rect x={x} y="172" width="60" height="100" rx="28" fill={cans} stroke={INK} strokeWidth="13" />
          <path d={`M${x + 22} 200v34`} stroke="#fff" strokeWidth="9" strokeLinecap="round" />
        </g>
      ))}

      <path
        d="M108 206C108 158 178 152 200 194C222 152 292 158 292 206C292 258 222 264 200 226C178 264 108 258 108 206Z"
        fill={INK}
      />
      <ellipse cx="152" cy="207" rx="31" ry="32" fill="#fff" />
      <ellipse cx="248" cy="207" rx="31" ry="32" fill="#fff" />
      <g className="pupils">
        <circle cx="154" cy="209" r="17" fill={INK} />
        <circle cx="246" cy="209" r="17" fill={INK} />
        <circle cx="160" cy="202" r="6" fill="#fff" />
        <circle cx="252" cy="202" r="6" fill="#fff" />
      </g>
      <path d="M150 276C176 292 226 292 252 274C250 320 222 336 200 336S154 318 150 276Z" fill={INK} />
      <path d="M176 318C186 304 214 304 225 317C218 328 184 328 176 318Z" fill={cans} />
      <path d="M170 284l12 18 12-15Z" fill="#fff" />
    </svg>
  );
}
