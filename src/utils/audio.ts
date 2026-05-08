/* ─── Web Audio API – Soft Melody Generator ─── */

let audioCtx: AudioContext | null = null;
let isPlaying = false;
let stopTimeout: ReturnType<typeof setTimeout> | null = null;
let activeNodes: { oscillator: OscillatorNode; gain: GainNode }[] = [];

/**
 * Creates a soft, warm melody using Web Audio API.
 * No external audio files needed.
 */
export function playMelody(): void {
  if (isPlaying) return;

  try {
    audioCtx = audioCtx || new AudioContext();
    isPlaying = true;

    // Pentatonic-ish warm notes (frequencies in Hz)
    const notes = [
      { freq: 523.25, start: 0, duration: 0.8 },    // C5
      { freq: 659.25, start: 0.6, duration: 0.8 },   // E5
      { freq: 783.99, start: 1.2, duration: 1.0 },   // G5
      { freq: 880.00, start: 1.8, duration: 1.0 },   // A5
      { freq: 783.99, start: 2.6, duration: 0.8 },   // G5
      { freq: 659.25, start: 3.2, duration: 1.2 },   // E5
      { freq: 523.25, start: 4.0, duration: 1.5 },   // C5
      { freq: 392.00, start: 4.8, duration: 1.0 },   // G4
      { freq: 440.00, start: 5.6, duration: 1.0 },   // A4
      { freq: 523.25, start: 6.2, duration: 2.0 },   // C5
    ];

    const now = audioCtx.currentTime;
    activeNodes = [];

    for (const note of notes) {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(note.freq, now + note.start);

      // Soft envelope
      gain.gain.setValueAtTime(0, now + note.start);
      gain.gain.linearRampToValueAtTime(0.08, now + note.start + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.001, now + note.start + note.duration);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(now + note.start);
      osc.stop(now + note.start + note.duration + 0.1);

      activeNodes.push({ oscillator: osc, gain });
    }

    // Auto-stop flag after melody finishes
    const totalDuration = 8.5;
    stopTimeout = setTimeout(() => {
      isPlaying = false;
      activeNodes = [];
    }, totalDuration * 1000);
  } catch {
    // Silently fail if Web Audio API not supported
    isPlaying = false;
  }
}

/**
 * Stops any currently playing melody.
 */
export function stopMelody(): void {
  if (stopTimeout) {
    clearTimeout(stopTimeout);
    stopTimeout = null;
  }

  for (const node of activeNodes) {
    try {
      node.gain.gain.cancelScheduledValues(0);
      node.gain.gain.setValueAtTime(0, 0);
      node.oscillator.stop();
    } catch {
      // Node may already be stopped
    }
  }
  activeNodes = [];
  isPlaying = false;
}

/**
 * Returns current playback state.
 */
export function isMelodyPlaying(): boolean {
  return isPlaying;
}
