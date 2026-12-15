// Renderer: kertas foto berbingkai kayu, HUD Bahasa Indonesia.
import { W, H, PANEL, ORDERS } from './config.js';
import { paintScene } from './scene.js';

export const BTN = {
  main: { x: 490, y: 520, w: 300, h: 60 },
  restart: { x: 56, y: 648, w: 170, h: 48 },
  hint: { x: 1004, y: 648, w: 220, h: 48 },
};

export function draw(c, world, now) {
  // meja studio
  const g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#4a3423'); g.addColorStop(1, '#33241a');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.strokeStyle = 'rgba(255,220,180,.05)'; c.lineWidth = 2;
  for (let y = 40; y < H; y += 64) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }

  drawHud(c, world, now);
  drawPanel(c, PANEL.leftX, world.base, world, now, 'CETAKAN ASLI');
  drawPanel(c, PANEL.rightX, world.mutated, world, now, 'CETAKAN KEDUA');
  drawButtons(c, world);

  if (world.phase === 'title') drawTitle(c);
  else if (world.phase === 'orderDone') drawOverlay(c, world,
    'Pesanan Selesai!', `Bonus waktu +${world.lastBonus} · Skor ${world.score}`,
    'Pesanan Berikutnya');
  else if (world.phase === 'victory') drawOverlay(c, world,
    'Semua Pesanan Beres!', `Skor akhir ${world.score} — Pak Salim bangga.`,
    'Main Lagi');
  else if (world.phase === 'gameOver') drawOverlay(c, world,
    'Waktu Habis!', `Sisa ${world.remaining} perbedaan belum ketemu. Skor ${world.score}`,
    'Coba Lagi');
}

function drawHud(c, world, now) {
  c.textAlign = 'left'; c.textBaseline = 'alphabetic';
  c.fillStyle = '#f7e8c9';
  c.font = 'bold 40px Georgia, serif';
  c.fillText('DUA CETAKAN', 56, 58);
  c.font = '17px Georgia, serif'; c.fillStyle = '#d9c39a';
  c.fillText('Studio Foto Salim · Yogyakarta — temukan yang diutak-atik sepupu iseng', 58, 86);

  c.textAlign = 'right';
  c.fillStyle = '#f7e8c9'; c.font = 'bold 30px Georgia, serif';
  c.fillText(`Skor ${world.score}`, 1224, 56);
  c.font = '17px Georgia, serif'; c.fillStyle = '#d9c39a';
  const combo = world.combo > 1 ? ` · Kombo ×${world.combo}` : '';
  c.fillText(`${world.order.name}${combo}`, 1224, 84);

  // bilah waktu
  const frac = Math.max(0, world.timeLeft / world.order.seconds);
  const urgent = world.timeLeft < 15 && world.phase === 'play';
  c.fillStyle = 'rgba(0,0,0,.35)';
  roundRect(c, 56, 104, 720, 20, 10); c.fill();
  c.fillStyle = urgent && Math.floor(now * 3) % 2 ? '#e8452c' : (frac < 0.25 ? '#e07b39' : '#7bc47f');
  if (frac > 0) { roundRect(c, 56, 104, 720 * frac, 20, 10); c.fill(); }
  c.fillStyle = '#fff8e7'; c.font = 'bold 15px Georgia, serif'; c.textAlign = 'center';
  c.fillText(`${Math.max(0, Math.ceil(world.timeLeft))} detik`, 416, 119);

  // sisa perbedaan + titik temuan, sebaris bilah waktu
  c.textAlign = 'left'; c.fillStyle = '#f7e8c9';
  c.font = 'bold 19px Georgia, serif';
  c.fillText(`Sisa perbedaan: ${world.remaining}`, 800, 120);
  world.diffs.forEach((d, i) => {
    c.beginPath(); c.arc(1010 + i * 26, 113, 8, 0, 7);
    c.fillStyle = d.found ? '#e8452c' : 'rgba(247,232,201,.25)';
    c.fill();
    c.strokeStyle = 'rgba(247,232,201,.6)'; c.lineWidth = 1.5; c.stroke();
  });
}

function drawPanel(c, x, state, world, now, caption) {
  // bingkai kayu + kertas foto
  c.fillStyle = '#6b4423';
  roundRect(c, x - 14, PANEL.y - 14, PANEL.w + 28, PANEL.h + 44, 10); c.fill();
  c.fillStyle = '#8a5a33';
  roundRect(c, x - 9, PANEL.y - 9, PANEL.w + 18, PANEL.h + 34, 8); c.fill();
  c.fillStyle = '#fffdf4';
  c.fillRect(x - 4, PANEL.y - 4, PANEL.w + 8, PANEL.h + 24);
  c.save();
  c.beginPath(); c.rect(x, PANEL.y, PANEL.w, PANEL.h); c.clip();
  c.translate(x, PANEL.y);
  paintScene(c, state);
  // cincin temuan
  for (const d of world.diffs) {
    if (!d.found) continue;
    c.strokeStyle = '#e8452c'; c.lineWidth = 4;
    c.beginPath(); c.arc(d.x, d.y, d.r * 0.66 + 6, 0, 7); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 1.6;
    c.beginPath(); c.arc(d.x, d.y, d.r * 0.66 + 10, 0, 7); c.stroke();
  }
  // cincin petunjuk berdenyut
  if (world.hintTarget && world.phase === 'play') {
    const d = world.hintTarget;
    const pulse = 6 + Math.sin(now * 6) * 4;
    c.strokeStyle = '#ffd23c'; c.lineWidth = 4; c.setLineDash([10, 7]);
    c.beginPath(); c.arc(d.x, d.y, d.r * 0.66 + 8 + pulse, 0, 7); c.stroke();
    c.setLineDash([]);
  }
  // tanda salah klik memudar
  for (const m of world.missMarks) {
    const a = Math.max(0, 1 - (now - m.at) / 0.9);
    c.strokeStyle = `rgba(232,69,44,${a})`; c.lineWidth = 5; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(m.x - 13, m.y - 13); c.lineTo(m.x + 13, m.y + 13);
    c.moveTo(m.x + 13, m.y - 13); c.lineTo(m.x - 13, m.y + 13);
    c.stroke();
  }
  c.restore();
  c.fillStyle = '#6b4a2a'; c.font = 'italic 15px Georgia, serif';
  c.textAlign = 'center';
  c.fillText(caption, x + PANEL.w / 2, PANEL.y + PANEL.h + 17);
}

function drawButtons(c, world) {
  button(c, BTN.restart, 'Ulangi (R)', world.phase === 'play');
  button(c, BTN.hint, `Kaca Pembesar ×${world.hintsLeft} (H)`,
    world.phase === 'play' && world.hintsLeft > 0);
  c.fillStyle = 'rgba(247,232,201,.75)';
  c.font = '15px Georgia, serif'; c.textAlign = 'center';
  c.fillText('Klik perbedaan di panel mana pun · salah klik −5 detik · petunjuk −150 skor',
    640, 676);
}

function button(c, b, text, enabled) {
  c.fillStyle = enabled ? '#8a5a33' : 'rgba(120,90,60,.45)';
  roundRect(c, b.x, b.y, b.w, b.h, 12); c.fill();
  c.strokeStyle = 'rgba(247,232,201,.55)'; c.lineWidth = 2;
  roundRect(c, b.x, b.y, b.w, b.h, 12); c.stroke();
  c.fillStyle = enabled ? '#fff8e7' : 'rgba(255,248,231,.55)';
  c.font = 'bold 19px Georgia, serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillText(text, b.x + b.w / 2, b.y + b.h / 2 + 1);
  c.textBaseline = 'alphabetic';
}

function drawTitle(c) {
  shade(c);
  c.textAlign = 'center';
  c.fillStyle = '#f7e8c9'; c.font = 'bold 64px Georgia, serif';
  c.fillText('DUA CETAKAN', 640, 268);
  c.font = 'italic 22px Georgia, serif'; c.fillStyle = '#e8d5ae';
  c.fillText('Studio Foto Salim, Yogyakarta', 640, 306);
  c.font = '20px Georgia, serif'; c.fillStyle = '#fff8e7';
  const lines = [
    'Rani si arsiparis memeriksa dua cetakan foto keluarga yang sama —',
    'satu cetakan diam-diam diutak-atik sepupu iseng.',
    'Temukan semua perbedaan sebelum waktu habis. Lima pesanan menanti,',
    'dari Keluarga Bu Tini sampai Potret Terakhir Pak Salim.',
  ];
  lines.forEach((l, i) => c.fillText(l, 640, 356 + i * 30));
  button(c, BTN.main, 'Mulai Memeriksa', true);
}

function drawOverlay(c, world, title, sub, btnText) {
  shade(c);
  c.textAlign = 'center';
  c.fillStyle = '#f7e8c9'; c.font = 'bold 52px Georgia, serif';
  c.fillText(title, 640, 380);
  c.font = '21px Georgia, serif'; c.fillStyle = '#fff8e7';
  c.fillText(sub, 640, 428);
  c.font = '17px Georgia, serif'; c.fillStyle = '#e8d5ae';
  c.fillText(world.order.name, 640, 462);
  button(c, BTN.main, btnText, true);
}

function shade(c) {
  c.fillStyle = 'rgba(30,20,12,.68)';
  c.fillRect(0, 0, W, H);
}

function roundRect(c, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}

export { ORDERS };
