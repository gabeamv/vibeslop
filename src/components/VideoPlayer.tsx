"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { INK } from "@/lib/ink";
import { Splat } from "./Ink";

const PLAY_EVENT = "vibeslop:play";

type Props = { id: string; title: string; ink: string; seed: number };

/** Shows the thumbnail first and only loads YouTube's player on click. */
export function VideoPlayer({ id, title, ink, seed }: Props) {
  const [playing, setPlaying] = useState(false);
  const [thumb, setThumb] = useState("maxresdefault");

  // Starting one video stops the others.
  useEffect(() => {
    const onPlay = (e: Event) => {
      if ((e as CustomEvent<number>).detail !== seed) setPlaying(false);
    };
    window.addEventListener(PLAY_EVENT, onPlay);
    return () => window.removeEventListener(PLAY_EVENT, onPlay);
  }, [seed]);

  if (playing)
    return (
      <iframe
        className="absolute inset-0 size-full"
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`}
        title={`${title} video`}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    );

  return (
    <button
      type="button"
      aria-label={`Play the ${title} video`}
      className="group absolute inset-0 size-full cursor-pointer"
      onClick={() => {
        window.dispatchEvent(new CustomEvent(PLAY_EVENT, { detail: seed }));
        setPlaying(true);
      }}
    >
      <Image
        src={`https://i.ytimg.com/vi/${id}/${thumb}.jpg`}
        alt=""
        fill
        sizes="(min-width: 1024px) 60vw, 100vw"
        className="object-cover transition-transform duration-300 group-hover:scale-105"
        onError={() => setThumb("hqdefault")}
      />
      <span className="absolute top-1/2 left-1/2 block w-[clamp(130px,34%,250px)] -translate-1/2 transition-transform duration-200 group-hover:scale-115 group-hover:rotate-12 group-active:scale-90">
        <Splat seed={seed + 70} color={ink} gloss={false} className="block w-full" />
        <svg viewBox="0 0 40 40" aria-hidden="true" className="absolute inset-[35%]">
          <path
            d="M11 6.5v27L34 20Z"
            fill="#fff"
            stroke={INK}
            strokeWidth="5"
            strokeLinejoin="round"
            paintOrder="stroke"
          />
        </svg>
      </span>
    </button>
  );
}
