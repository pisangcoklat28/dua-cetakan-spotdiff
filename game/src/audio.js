// Suara WebAudio sintesis; konteks dibuat pada gestur pertama.
let ctx = null;
export function ensureAudio() {
  if (!ctx) {
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); }
    catch { ctx = null; }
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  if (!ctx) return;
  const t = ctx.currentTime + at;
  const osc = ctx.createOscillator(), g = ctx.createGain();
  osc.type = type; osc.frequency.value = freq;
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  osc.connect(g).connect(ctx.destination);
  osc.start(t); osc.stop(t + dur + 0.02);
}
export function playEvent(ev) {
  if (!ctx) return;
  switch (ev.type) {
    case 'find': { // arpeggio naik mengikuti kombo
      const base = 523 * Math.pow(2, Math.min(ev.combo - 1, 7) / 12);
      tone(base, 0, 0.16, 'triangle');
      tone(base * 1.25, 0.07, 0.16, 'triangle');
      tone(base * 1.5, 0.14, 0.22, 'triangle');
      break; }
    case 'miss': tone(110, 0, 0.22, 'sine', 0.22); tone(82, 0.02, 0.26, 'sine', 0.18); break;
    case 'hint': tone(1318, 0, 0.3, 'sine', 0.08); tone(1760, 0.1, 0.34, 'sine', 0.07); break;
    case 'tick': tone(988, 0, 0.07, 'square', 0.05); break;
    case 'orderDone': case 'victory':
      [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.3, 'triangle'));
      break;
    case 'gameOver':
      [392, 330, 262].forEach((f, i) => tone(f, i * 0.2, 0.34, 'triangle'));
      break;
  }
}
