// Masukan tetikus + papan ketik; klik panel mana pun dipetakan ke
// koordinat adegan lokal yang sama.
import { PANEL } from './config.js';
import { BTN } from './render.js';

function inBtn(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }

export function attachInput(canvas, world, hooks) {
  canvas.addEventListener('pointerdown', e => {
    hooks.gesture();
    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX - rect.left) * canvas.width / rect.width;
    const y = (e.clientY - rect.top) * canvas.height / rect.height;
    const now = hooks.now();
    if (world.phase !== 'play') {
      if (inBtn(BTN.main, x, y)) hooks.mainAction();
      return;
    }
    if (inBtn(BTN.restart, x, y)) { world.restartOrder(); return; }
    if (inBtn(BTN.hint, x, y)) { world.hint(now); return; }
    for (const px of [PANEL.leftX, PANEL.rightX]) {
      if (x >= px && x <= px + PANEL.w && y >= PANEL.y && y <= PANEL.y + PANEL.h) {
        world.click(x - px, y - PANEL.y, now);
        return;
      }
    }
  });
  window.addEventListener('keydown', e => {
    hooks.gesture();
    const k = e.key.toLowerCase();
    if (k === 'h') world.hint(hooks.now());
    else if (k === 'r') world.restartOrder();
    else if (k === 'enter' || k === ' ') {
      if (world.phase !== 'play') { e.preventDefault(); hooks.mainAction(); }
    }
  });
}
