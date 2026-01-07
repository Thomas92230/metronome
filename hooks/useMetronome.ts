import { useEffect, useState } from "react";
import { onBeat } from "../audio/metronomeEngine";

export function useMetronome() {
  const [beat, setBeat] = useState(0);
  const [isAccent, setIsAccent] = useState(false);

  useEffect(() => {
  const unsubscribe = onBeat((beat, accent) => {
    setBeat(beat);
    setIsAccent(accent);
  });

  return unsubscribe;
}, []);

  return { beat, isAccent };
}
