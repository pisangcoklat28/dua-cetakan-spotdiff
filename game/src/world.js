// Mesin keadaan DUA CETAKAN: title -> play -> orderDone -> ... -> victory,
// play -> gameOver saat waktu habis.
import { ORDERS, SCORE, HINTS_PER_ORDER, CLICK_PAD } from './config.js';
import { buildOrder } from './mutate.js';

export class World {
  constructor(seed) {
    this.seed = seed;
    this.phase = 'title';
    this.score = 0;
    this.orderIndex = 0;
    this.combo = 0;
    this.events = [];
    this.loadOrder(0);
  }
  get order() { return ORDERS[this.orderIndex]; }
  loadOrder(i) {
    this.orderIndex = i;
    const built = buildOrder(this.seed, i, ORDERS[i]);
    this.base = built.base;
    this.mutated = built.mutated;
    this.diffs = built.diffs.map(d => ({ ...d, found: false }));
    this.timeLeft = ORDERS[i].seconds;
    this.hintsLeft = HINTS_PER_ORDER;
    this.combo = 0;
    this.missMarks = [];
    this.hintTarget = null;
    this.hintUntil = 0;
    this.lastTickSecond = Math.ceil(this.timeLeft);
  }
  get remaining() { return this.diffs.filter(d => !d.found).length; }
  start() {
    this.score = 0;
    this.loadOrder(0);
    this.phase = 'play';
  }
  restartOrder() {
    if (this.phase !== 'play' && this.phase !== 'gameOver') return;
    this.loadOrder(this.orderIndex);
    this.phase = 'play';
  }
  // Klik pada koordinat adegan lokal (sama untuk kedua panel).
  click(x, y, now) {
    if (this.phase !== 'play') return null;
    const hit = this.diffs.find(d =>
      Math.hypot(d.x - x, d.y - y) <= d.r + CLICK_PAD);
    if (hit && hit.found) return 'already';
    if (hit) {
      hit.found = true;
      this.combo += 1;
      const gain = SCORE.find + SCORE.comboStep * (this.combo - 1);
      this.score += gain;
      this.events.push({ type: 'find', combo: this.combo, label: hit.label });
      if (this.remaining === 0) this.finishOrder();
      return 'find';
    }
    this.combo = 0;
    this.score = Math.max(0, this.score + SCORE.miss);
    this.timeLeft += SCORE.missTime;
    this.missMarks.push({ x, y, at: now });
    this.events.push({ type: 'miss' });
    if (this.timeLeft <= 0) this.gameOver();
    return 'miss';
  }
  hint(now) {
    if (this.phase !== 'play' || this.hintsLeft <= 0) return false;
    const target = this.diffs.find(d => !d.found);
    if (!target) return false;
    this.hintsLeft -= 1;
    this.score = Math.max(0, this.score + SCORE.hint);
    this.hintTarget = target;
    this.hintUntil = now + 2.6;
    this.events.push({ type: 'hint' });
    return true;
  }
  finishOrder() {
    const bonus = Math.max(0, Math.floor(this.timeLeft)) * SCORE.timeBonus;
    this.score += bonus;
    this.lastBonus = bonus;
    this.phase = this.orderIndex >= ORDERS.length - 1 ? 'victory' : 'orderDone';
    this.events.push({ type: this.phase === 'victory' ? 'victory' : 'orderDone' });
  }
  nextOrder() {
    if (this.phase !== 'orderDone') return;
    this.loadOrder(this.orderIndex + 1);
    this.phase = 'play';
  }
  gameOver() {
    this.timeLeft = 0;
    this.phase = 'gameOver';
    this.events.push({ type: 'gameOver' });
  }
  tick(dt, now) {
    this.missMarks = this.missMarks.filter(m => now - m.at < 0.9);
    if (this.hintTarget && now > this.hintUntil) this.hintTarget = null;
    if (this.phase !== 'play') return;
    this.timeLeft -= dt;
    const sec = Math.ceil(this.timeLeft);
    if (sec !== this.lastTickSecond) {
      this.lastTickSecond = sec;
      if (sec <= 10 && sec > 0) this.events.push({ type: 'tick' });
    }
    if (this.timeLeft <= 0) this.gameOver();
  }
  drainEvents() { const e = this.events; this.events = []; return e; }
}
