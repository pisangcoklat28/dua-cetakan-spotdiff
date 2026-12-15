// Bootstrap DUA CETAKAN: canvas 1280x720, loop rAF, mode shot untuk dossier.
import { World } from './world.js';
import { draw } from './render.js';
import { attachInput } from './input.js';
import { ensureAudio, playEvent } from './audio.js';
import { stageShot } from './shots.js';
import { DEFAULT_SEED } from './config.js';

const params = new URLSearchParams(location.search);
const seed = Number(params.get('seed')) || DEFAULT_SEED;
const shot = params.get('shot');
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const world = new World(seed);
let shotFrozen = false;
if (shot) shotFrozen = stageShot(world, shot, performance.now() / 1000);

function mainAction() {
  if (world.phase === 'title' || world.phase === 'victory') world.start();
  else if (world.phase === 'orderDone') world.nextOrder();
  else if (world.phase === 'gameOver') world.restartOrder();
}
attachInput(canvas, world, {
  gesture: ensureAudio,
  now: () => performance.now() / 1000,
  mainAction,
});

let last = performance.now();
function frame(t) {
  const dt = Math.min(0.1, (t - last) / 1000);
  last = t;
  const now = t / 1000;
  if (!shotFrozen) {
    world.tick(dt, now);
    for (const ev of world.drainEvents()) playEvent(ev);
  }
  draw(ctx, world, now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// Kait uji headless (tidak dipakai permainan).
window.__duaCetakan = { world, mainAction };
