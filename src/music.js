// Tiny self-contained "Jingle Bells" music box.
// Uses the Web Audio API so the book never depends on a hotlinked MP3.

const NOTE_FREQUENCIES = {
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
};

// [note, length in beats]; a null note is a rest.
const MELODY = [
  ['E4', 1], ['E4', 1], ['E4', 2],
  ['E4', 1], ['E4', 1], ['E4', 2],
  ['E4', 1], ['G4', 1], ['C4', 1], ['D4', 1], ['E4', 4],
  ['F4', 1], ['F4', 1], ['F4', 1.5], ['F4', 0.5],
  ['F4', 1], ['E4', 1], ['E4', 1], ['E4', 0.5], ['E4', 0.5],
  ['D4', 1], ['D4', 1], ['E4', 1], ['D4', 2], ['G4', 2],

  ['E4', 1], ['E4', 1], ['E4', 2],
  ['E4', 1], ['E4', 1], ['E4', 2],
  ['E4', 1], ['G4', 1], ['C4', 1], ['D4', 1], ['E4', 4],
  ['F4', 1], ['F4', 1], ['F4', 1.5], ['F4', 0.5],
  ['F4', 1], ['E4', 1], ['E4', 1], ['E4', 1],
  ['G4', 1], ['G4', 1], ['F4', 1], ['D4', 1], ['C4', 4],
  [null, 2],
];

const BEAT_SECONDS = 60 / 112;

export function createChristmasMusic() {
  let context = null;
  let master = null;
  let timer = null;
  let nextNoteTime = 0;
  let step = 0;
  let playing = false;
  const activeOscillators = new Set();

  const ensureContext = () => {
    if (context) return true;

    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return false;

    context = new AudioContext();
    master = context.createGain();
    master.gain.value = 0.45;
    master.connect(context.destination);
    return true;
  };

  const playNote = (frequency, time, duration) => {
    const envelope = context.createGain();
    envelope.gain.setValueAtTime(0.0001, time);
    envelope.gain.exponentialRampToValueAtTime(0.32, time + 0.015);
    envelope.gain.exponentialRampToValueAtTime(0.0001, time + duration * 0.92);
    envelope.connect(master);

    const fundamental = context.createOscillator();
    fundamental.type = 'sine';
    fundamental.frequency.value = frequency;
    fundamental.connect(envelope);

    // A quiet upper harmonic gives the note a bell/music-box sparkle.
    const harmonic = context.createOscillator();
    const harmonicGain = context.createGain();
    harmonic.type = 'triangle';
    harmonic.frequency.value = frequency * 2;
    harmonicGain.gain.value = 0.16;
    harmonic.connect(harmonicGain);
    harmonicGain.connect(envelope);

    [fundamental, harmonic].forEach((oscillator) => {
      oscillator.start(time);
      oscillator.stop(time + duration);
      activeOscillators.add(oscillator);
      oscillator.onended = () => {
        activeOscillators.delete(oscillator);
        oscillator.disconnect();
      };
    });
  };

  const schedule = () => {
    while (nextNoteTime < context.currentTime + 0.25) {
      const [note, beats] = MELODY[step];
      const duration = beats * BEAT_SECONDS;

      if (note) {
        playNote(NOTE_FREQUENCIES[note], nextNoteTime, duration);
      }

      nextNoteTime += duration;
      step = (step + 1) % MELODY.length;
    }
  };

  const play = async () => {
    if (!ensureContext()) return false;

    try {
      await context.resume();
    } catch {
      return false;
    }

    if (playing) return true;

    playing = true;
    nextNoteTime = context.currentTime + 0.06;
    schedule();
    timer = window.setInterval(schedule, 60);
    return true;
  };

  const pause = () => {
    playing = false;

    if (timer) {
      window.clearInterval(timer);
      timer = null;
    }

    activeOscillators.forEach((oscillator) => {
      try {
        oscillator.stop();
      } catch {
        // Already stopped.
      }
    });
    activeOscillators.clear();
  };

  const dispose = () => {
    pause();
    if (context) {
      context.close().catch(() => {});
      context = null;
      master = null;
    }
  };

  return {
    play,
    pause,
    dispose,
    isPlaying: () => playing,
  };
}