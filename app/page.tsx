"use client";

import { useState } from "react";
import {
  startMetronome,
  stopMetronome,
  setTempo,
  setSubdivision,
  setTimeSignature,
} from "../audio/metronomeEngine";

import { loadPresets, savePresets } from "../utils/presets";
import { Preset } from "../types/preset";

export default function Home() {
  const isClient = typeof window !== "undefined";

  /* ======================
     États UI
  ====================== */
  const [isPlaying, setIsPlaying] = useState(false);
  const [bpm, setBpm] = useState(120);

  const [subdivision, setSubdivisionUI] =
    useState<"quarter" | "eighth" | "triplet">("quarter");

  const [presets, setPresets] = useState<Preset[]>(() => {
  if (typeof window === "undefined") return [];
  return loadPresets();
});

  /* ======================
     Métronome
  ====================== */
  const toggleMetronome = () => {
    if (isPlaying) stopMetronome();
    else startMetronome(bpm);

    setIsPlaying((p) => !p);
  };

  const handleBpmChange = (value: number) => {
    setBpm(value);
    setTempo(value);
  };

  const handleSubdivisionChange = (
    value: "quarter" | "eighth" | "triplet"
  ) => {
    setSubdivisionUI(value);
    setSubdivision(value);
  };

  /* ======================
     Presets
  ====================== */
  const saveCurrentPreset = () => {
    const name = prompt("Nom du preset ?");
    if (!name) return;

    const updated: Preset[] = [
      ...presets,
      { name, bpm, beatsPerBar: 4, subdivision },
    ];

    setPresets(updated);
    savePresets(updated);
  };

  const loadPreset = (preset: Preset) => {
    setBpm(preset.bpm);
    setSubdivisionUI(preset.subdivision);

    setTempo(preset.bpm);
    setSubdivision(preset.subdivision);
    setTimeSignature(preset.beatsPerBar);

    if (isPlaying) {
      stopMetronome();
      startMetronome(preset.bpm);
    }
  };

  /* ======================
     UI
  ====================== */
  return (
    <main className="min-h-screen flex items-center justify-center bg-zinc-100 dark:bg-black">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg dark:bg-zinc-900">
        <h1 className="mb-6 text-center text-3xl font-bold">
          Métronome 🎵
        </h1>

        <div className="flex flex-col gap-6">
          <div className="text-center text-5xl font-mono">
            {bpm} BPM
          </div>

          <input
            type="range"
            min={40}
            max={220}
            value={bpm}
            onChange={(e) => handleBpmChange(Number(e.target.value))}
          />

          <select
            value={subdivision}
            onChange={(e) =>
              handleSubdivisionChange(
                e.target.value as "quarter" | "eighth" | "triplet"
              )
            }
          >
            <option value="quarter">Noires</option>
            <option value="eighth">Croches</option>
            <option value="triplet">Triolets</option>
          </select>

          <button onClick={toggleMetronome}>
            {isPlaying ? "⏸ Stop" : "▶ Play"}
          </button>

          <button onClick={saveCurrentPreset}>
            💾 Sauvegarder le preset
          </button>

          {/* 🔒 PRESSETS CLIENT-ONLY */}
          {isClient && presets.length > 0 && (
            <div className="mt-2">
              <p className="text-sm font-semibold text-zinc-600">
                Presets
              </p>

              <div className="flex gap-3 overflow-x-auto pb-2">
                {presets.map((preset, i) => (
                  <button
                    key={i}
                    onClick={() => loadPreset(preset)}
                    className="min-w-[120px] rounded-xl border px-4 py-3 hover:bg-zinc-100"
                  >
                    <div className="text-sm font-medium">
                      {preset.name}
                    </div>
                    <div className="text-xs text-zinc-500">
                      {preset.bpm} BPM
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
