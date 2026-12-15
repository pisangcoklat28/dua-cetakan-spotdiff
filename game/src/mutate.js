// Pemilihan perbedaan: elemen unik, saling berjarak >= MIN_GAP, tepat satu
// mutasi per elemen, mutasi yang tidak mengubah keadaan dibuang.
import { ELEMENTS, baseState } from './scene.js';
import { orderRng, shuffle } from './random.js';
import { MIN_GAP } from './config.js';

export function buildOrder(seed, orderIndex, order) {
  const rng = orderRng(seed, orderIndex);
  const base = baseState(rng);
  const mutated = JSON.parse(JSON.stringify(base));
  const candidates = shuffle(rng, ELEMENTS);
  const chosen = [];
  for (const el of candidates) {
    if (chosen.length >= order.diffs) break;
    if (chosen.some(o => Math.hypot(o.x - el.x, o.y - el.y) < MIN_GAP)) continue;
    const subtle = el.mutations.filter(m => m.kind === 'subtle');
    const loud = el.mutations.filter(m => m.kind === 'loud');
    let pool;
    if (subtle.length && loud.length) pool = rng() < order.subtle ? subtle : loud;
    else pool = subtle.length ? subtle : loud;
    const mut = pool[Math.floor(rng() * pool.length)];
    const before = JSON.stringify(mutated);
    mut.apply(mutated);
    if (JSON.stringify(mutated) === before) continue; // tidak berubah: buang
    chosen.push({ id: el.id, label: el.label, x: el.x, y: el.y, r: el.r, kind: mut.kind });
  }
  return { base, mutated, diffs: chosen };
}
