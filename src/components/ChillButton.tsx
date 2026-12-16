"use client";

import { useState } from "react";

/** Pauses everything that moves by itself. */
export function ChillButton() {
  const [chill, setChill] = useState(false);
  return (
    <button
      type="button"
      className="btn bg-ink text-white"
      onClick={() => {
        document.documentElement.toggleAttribute("data-chill", !chill);
        setChill(!chill);
      }}
    >
      {chill ? "Unchill" : "Chill mode"}
    </button>
  );
}
