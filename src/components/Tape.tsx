function Strip({ words, className, reverse }: { words: string[]; className: string; reverse?: boolean }) {
  const run = Array.from({ length: Math.ceil(16 / words.length) }, () => words).flat();
  return (
    <div className={`absolute -inset-x-8 top-1/2 flex -translate-y-1/2 overflow-hidden py-3 text-ink ${className}`}>
      {[0, 1].map((copy) => (
        <div
          key={copy}
          className="tape flex shrink-0 items-center font-display text-xl whitespace-nowrap sm:text-2xl"
          style={reverse ? { animationDirection: "reverse" } : undefined}
        >
          {run.map((word, i) => (
            <span key={i} className="flex items-center">
              <span className="px-6">{word}</span>
              <span className="size-4 rounded-full bg-ink" />
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

/** Two strips of tape crossing over each other. */
export function Tape({ words }: { words: string[] }) {
  return (
    <div aria-hidden="true" className="relative z-20 -mt-20 h-40 overflow-x-clip">
      <Strip words={words} className="rotate-[2.5deg] bg-pink" reverse />
      <Strip words={words} className="rotate-[-2deg] bg-lime" />
    </div>
  );
}
