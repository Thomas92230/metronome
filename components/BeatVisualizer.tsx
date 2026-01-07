"use client";

import { useEffect, useState } from "react";
import { onBeat } from "../audio/metronomeEngine";

const BEATS_PER_BAR = 4;

export default function BeatVisualizer() {
  const [beat, setBeat] = useState(0);

  useEffect(() => {
  onBeat((currentBeat) => {
    if (process.env.NODE_ENV === "development") {
      performance.mark("beat-ui");
    }

    setBeat(currentBeat);
  });
}, []);

  return (
    <div className="flex justify-center py-6">
      <div className="relative w-40 h-40">
        {Array.from({ length: BEATS_PER_BAR }).map((_, i) => {
          const angle = (i / BEATS_PER_BAR) * 360;
          const active = i === beat;

          return (
            <div
              key={i}
              className={`
                absolute top-1/2 left-1/2
                w-4 h-4 rounded-full
                transition-all
                ${active ? "bg-red-500 scale-150" : "bg-zinc-400"}
              `}
              style={{
                transform: `
                  rotate(${angle}deg)
                  translate(70px)
                  rotate(-${angle}deg)
                `,
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
