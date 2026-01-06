"use client";

import { useState } from "react";
import {
  startMetronome,
  stopMetronome,
  setTempo,
} from "../audio/metronomeEngine";

export default function Home() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [bpm, setBpm] = useState(120);

  const toggleMetronome = () => {
    if (isPlaying) {
      stopMetronome();
    } else {
      startMetronome(bpm);
    }
    setIsPlaying(!isPlaying);
  };

  const handleBpmChange = (value: number) => {
    setBpm(value);
    setTempo(value);
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-zinc-100 dark:bg-black">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg dark:bg-zinc-900">
        <h1 className="mb-6 text-center text-3xl font-bold text-zinc-900 dark:text-white">
          Métronome 🎵
        </h1>

        <div className="flex flex-col gap-6">
          <div className="text-center text-5xl font-mono font-semibold text-zinc-800 dark:text-zinc-100">
            {bpm} BPM
          </div>

          {/* SLIDER BPM */}
          <input
            type="range"
            min={40}
            max={220}
            value={bpm}
            onChange={(e) => handleBpmChange(Number(e.target.value))}
            className="w-full accent-black dark:accent-white"
          />

          <button
            onClick={toggleMetronome}
            className="w-full rounded-xl bg-black py-3 text-lg font-semibold text-white transition hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
          >
            {isPlaying ? "⏸ Stop" : "▶ Play"}
          </button>
        </div>
      </div>
    </main>
  );
}
