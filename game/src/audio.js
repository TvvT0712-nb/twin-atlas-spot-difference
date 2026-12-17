// Tiny WebAudio synth for The Twin Atlas: no audio files, everything is
// oscillator blips shaped by hand. Sound starts on first user gesture.
let ctx = null;
let enabled = true;

export function setSoundEnabled(on) { enabled = on; }
export function soundEnabled() { return enabled; }

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.12) {
  const ac = ensureContext();
  if (!ac || !enabled) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ac.currentTime + at);
  amp.gain.setValueAtTime(0, ac.currentTime + at);
  amp.gain.linearRampToValueAtTime(gain, ac.currentTime + at + 0.012);
  amp.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + at + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(ac.currentTime + at);
  osc.stop(ac.currentTime + at + dur + 0.05);
}

export function playFound(streak = 1) {
  const base = 660 + Math.min(streak, 6) * 60;
  tone(base, 0, 0.16, 'triangle', 0.14);
  tone(base * 1.5, 0.07, 0.22, 'triangle', 0.12);
}

export function playMiss() {
  tone(180, 0, 0.18, 'sawtooth', 0.05);
  tone(140, 0.05, 0.2, 'sawtooth', 0.04);
}

export function playHint() {
  tone(1180, 0, 0.12, 'sine', 0.08);
  tone(1560, 0.09, 0.16, 'sine', 0.07);
}

export function playComplete() {
  [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.11, 0.3, 'triangle', 0.13));
}

export function playTimeUp() {
  [392, 330, 262].forEach((f, i) => tone(f, i * 0.16, 0.3, 'triangle', 0.11));
}
