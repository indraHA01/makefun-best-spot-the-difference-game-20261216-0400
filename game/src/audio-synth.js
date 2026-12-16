// audio-synth.js — every sound is synthesized; the cabinet ships no audio files.
// A soft wooden tick for a find, a low thock for a miss, a little harp for a win.

let ctx = null;
let muted = false;

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type, gain) {
  const c = ensureContext();
  if (!c || muted) return;
  const osc = c.createOscillator();
  const amp = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, c.currentTime + at);
  amp.gain.setValueAtTime(0, c.currentTime + at);
  amp.gain.linearRampToValueAtTime(gain, c.currentTime + at + 0.012);
  amp.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + at + dur);
  osc.connect(amp).connect(c.destination);
  osc.start(c.currentTime + at);
  osc.stop(c.currentTime + at + dur + 0.05);
}

export function toggleMute() { muted = !muted; return muted; }
export function isMuted() { return muted; }

export function playFind(streak) {
  const base = 660 + Math.min(streak, 8) * 55;
  tone(base, 0, 0.22, 'sine', 0.16);
  tone(base * 1.5, 0.07, 0.3, 'sine', 0.12);
  tone(base * 2, 0.14, 0.36, 'triangle', 0.07);
}

export function playMiss() {
  tone(150, 0, 0.2, 'triangle', 0.14);
  tone(112, 0.05, 0.26, 'sine', 0.12);
}

export function playHint() {
  tone(1180, 0, 0.16, 'sine', 0.08);
  tone(1560, 0.1, 0.24, 'sine', 0.07);
}

export function playWin() {
  [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, i * 0.11, 0.55, 'triangle', 0.13));
}

export function playTick() { tone(980, 0, 0.07, 'sine', 0.05); }
