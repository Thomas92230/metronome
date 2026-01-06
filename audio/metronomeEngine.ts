// audio/metronomeEngine.ts

let audioContext: AudioContext | null = null;
let nextNoteTime = 0;
let isPlaying = false;
let tempo = 120;

const lookahead = 25; // ms
const scheduleAheadTime = 0.1; // secondes
let timerID: number | null = null;

// Gestion des temps
let currentBeat = 0;
const beatsPerBar = 4;

/**
 * AudioContext (créé après interaction utilisateur)
 */
function getAudioContext() {
  if (!audioContext) {
    audioContext = new AudioContext();
  }
  return audioContext;
}

/**
 * Joue un clic (accentué ou normal)
 */
function playClick(time: number, isAccent: boolean) {
  const ctx = getAudioContext();

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  // Accent sur le temps 1
  osc.frequency.value = isAccent ? 1500 : 1000;
  gain.gain.setValueAtTime(isAccent ? 1 : 0.6, time);
  gain.gain.exponentialRampToValueAtTime(0.001, time + 0.05);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(time);
  osc.stop(time + 0.05);
}

/**
 * Passe au temps suivant
 */
function nextNote() {
  const secondsPerBeat = 60.0 / tempo;
  nextNoteTime += secondsPerBeat;

  currentBeat = (currentBeat + 1) % beatsPerBar;
}

/**
 * Scheduler précis
 */
function scheduler() {
  const ctx = getAudioContext();

  while (nextNoteTime < ctx.currentTime + scheduleAheadTime) {
    const isAccent = currentBeat === 0;
    playClick(nextNoteTime, isAccent);
    nextNote();
  }
}

/**
 * Démarrer
 */
export function startMetronome(bpm: number) {
  if (isPlaying) return;

  tempo = bpm;
  const ctx = getAudioContext();

  currentBeat = 0;
  nextNoteTime = ctx.currentTime + 0.05;
  isPlaying = true;

  timerID = window.setInterval(scheduler, lookahead);
}

/**
 * Arrêter
 */
export function stopMetronome() {
  if (!isPlaying) return;

  isPlaying = false;

  if (timerID) {
    clearInterval(timerID);
    timerID = null;
  }
}

/**
 * Changer le tempo à la volée
 */
export function setTempo(bpm: number) {
  tempo = bpm;
}
