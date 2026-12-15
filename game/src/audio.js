// Tiny WebAudio synth: no audio files, every sound is generated.
// The context is created lazily on the first user gesture.
let ctx = null;
let master = null;

function ensureContext() {
  if (ctx) {
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = 0.32;
  master.connect(ctx.destination);
  return ctx;
}

function tone(freq, start, dur, type = 'sine', gain = 0.5, slideTo = null) {
  if (!ensureContext()) return;
  const t0 = ctx.currentTime + start;
  const osc = ctx.createOscillator();
  const env = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  env.gain.setValueAtTime(0, t0);
  env.gain.linearRampToValueAtTime(gain, t0 + 0.012);
  env.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
  osc.connect(env).connect(master);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export function playFound(streak) {
  const base = 660 + Math.min(streak, 6) * 60;
  tone(base, 0, 0.16, 'sine', 0.55);
  tone(base * 1.5, 0.07, 0.22, 'sine', 0.5);
  tone(base * 2, 0.14, 0.3, 'triangle', 0.35);
}

export function playMiss() {
  tone(190, 0, 0.22, 'square', 0.16, 130);
  tone(140, 0.05, 0.24, 'triangle', 0.22, 96);
}

export function playHint() {
  tone(1180, 0, 0.14, 'sine', 0.3);
  tone(1560, 0.1, 0.2, 'sine', 0.26);
}

export function playWin() {
  [523, 659, 784, 1046, 784, 1046].forEach((f, i) => {
    tone(f, i * 0.13, 0.34, 'triangle', 0.45);
    tone(f * 2, i * 0.13, 0.2, 'sine', 0.14);
  });
}

export function playClick() {
  tone(880, 0, 0.07, 'triangle', 0.22);
}
