// Adegan halaman kampung yang digambar prosedural. Keadaan adegan adalah
// objek parameter kecil; cetakan kedua adalah klon yang dimutasi tepat satu
// perubahan per elemen terpilih (lihat mutate.js).
import { pick } from './random.js';

export function baseState(rng) {
  return {
    skyTop: pick(rng, ['#8ec9e8', '#7fb8dd', '#a5d3ec']),
    skyBot: pick(rng, ['#e8f3d8', '#f2ecd2', '#e2f0e4']),
    sunColor: '#f7c948', sunShift: 0,
    cloudCount: 3, cloudShift: 0,
    birdCount: 3,
    kiteVisible: true, kiteColor: '#d64541',
    roofColor: pick(rng, ['#b5542d', '#a34a28', '#c05f33']),
    wallColor: pick(rng, ['#f3e2c2', '#eed9b8', '#f6e8cc']),
    signText: 'STUDIO FOTO SALIM',
    doorOpen: false, doorColor: '#7a4a2b',
    curtainL: '#e8b4b8', winROpen: false, curtainR: '#b8d4e8',
    leafColor: '#4e9a4e', mangoCount: 6,
    awningColor: '#c94f4f', jarCount: 4,
    laundryCount: 4, flagCount: 7,
    becakBody: '#3f7fbf', becakUmbrella: true,
    bikeColor: '#c0392b',
    catVisible: true, catFlip: false,
    chickenCount: 3,
    flowerColor: '#e86a92',
    lampOn: false,
    pasarDir: 1,
    nenekDress: pick(rng, ['#7d5ba6', '#5b8a72', '#a65b7d']),
    ayahShirt: pick(rng, ['#4a7fb5', '#5b9a68', '#b58a4a']),
    ibuDress: pick(rng, ['#d97b4f', '#c94f7c', '#4f9a8a']),
    kidHat: '#e8c33c', kidShirt: '#5ba8d9',
    bucketVisible: true,
    stoneCount: 5,
  };
}

const M = (kind, apply) => ({ kind, apply });

// Setiap elemen: pusat klik lokal panel, radius, label, pelukis, mutasi.
export const ELEMENTS = [
  { id: 'matahari', label: 'matahari', x: 478, y: 58, r: 34,
    mutations: [M('loud', s => s.sunColor = '#f07f13'), M('subtle', s => s.sunShift = -26)],
    paint(c, s) { const x = this.x + s.sunShift;
      c.strokeStyle = s.sunColor; c.lineWidth = 4;
      for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4;
        c.beginPath(); c.moveTo(x + Math.cos(a) * 26, this.y + Math.sin(a) * 26);
        c.lineTo(x + Math.cos(a) * 36, this.y + Math.sin(a) * 36); c.stroke(); }
      c.fillStyle = s.sunColor; c.beginPath(); c.arc(x, this.y, 22, 0, 7); c.fill(); } },
  { id: 'awan', label: 'awan', x: 150, y: 62, r: 52,
    mutations: [M('loud', s => s.cloudCount = 2), M('subtle', s => s.cloudShift = 22)],
    paint(c, s) { c.fillStyle = '#ffffff';
      const spots = [[110, 58, 26], [196, 44, 20], [330, 66, 23]].slice(0, s.cloudCount);
      for (const [x, y, r] of spots) { const cx = x + s.cloudShift;
        for (const [dx, dy, rr] of [[0, 0, r], [-r, 6, r * .7], [r, 6, r * .75], [0, 9, r * .8]]) {
          c.beginPath(); c.arc(cx + dx, y + dy, rr, 0, 7); c.fill(); } } } },
  { id: 'burung', label: 'burung', x: 262, y: 118, r: 40,
    mutations: [M('subtle', s => s.birdCount = 4), M('subtle', s => s.birdCount = 2)],
    paint(c, s) { c.strokeStyle = '#3a4a5a'; c.lineWidth = 2.5;
      const spots = [[232, 108], [262, 122], [292, 104], [322, 120]].slice(0, s.birdCount);
      for (const [x, y] of spots) { c.beginPath();
        c.arc(x - 7, y, 7, Math.PI * 1.15, Math.PI * 1.95);
        c.arc(x + 7, y, 7, Math.PI * 1.05, Math.PI * 1.85); c.stroke(); } } },
  { id: 'layangan', label: 'layang-layang', x: 392, y: 96, r: 30,
    mutations: [M('loud', s => s.kiteVisible = false), M('loud', s => s.kiteColor = '#3f7fbf')],
    paint(c, s) { if (!s.kiteVisible) return;
      c.fillStyle = s.kiteColor; c.beginPath();
      c.moveTo(this.x, this.y - 26); c.lineTo(this.x + 18, this.y);
      c.lineTo(this.x, this.y + 30); c.lineTo(this.x - 18, this.y); c.closePath(); c.fill();
      c.strokeStyle = 'rgba(60,60,60,.55)'; c.lineWidth = 1.5; c.beginPath();
      c.moveTo(this.x, this.y + 30); c.quadraticCurveTo(this.x - 14, this.y + 58, this.x + 4, this.y + 84); c.stroke(); } },
  { id: 'atap', label: 'atap rumah', x: 168, y: 168, r: 62,
    mutations: [M('loud', s => s.roofColor = '#5f8f4e'), M('subtle', s => s.roofColor = '#8a3d1f')],
    paint(c, s) { c.fillStyle = s.roofColor; c.beginPath();
      c.moveTo(52, 196); c.lineTo(168, 118); c.lineTo(284, 196); c.closePath(); c.fill();
      c.strokeStyle = 'rgba(0,0,0,.18)'; c.lineWidth = 2;
      for (let i = 1; i < 4; i++) { const y = 118 + i * 19, w = i * 29;
        c.beginPath(); c.moveTo(168 - w, y); c.lineTo(168 + w, y); c.stroke(); } } },
  { id: 'papan', label: 'papan nama studio', x: 168, y: 222, r: 58,
    mutations: [M('subtle', s => s.signText = 'STUDIO FOTO SALIN'),
                M('subtle', s => s.signText = 'STUDIO FOTO SALIM!')],
    paint(c, s) { c.fillStyle = '#fff8e7'; c.strokeStyle = '#8a5a33'; c.lineWidth = 3;
      c.fillRect(78, 204, 180, 36); c.strokeRect(78, 204, 180, 36);
      c.fillStyle = '#6b3f1d'; c.font = 'bold 16px Georgia, serif';
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(s.signText, 168, 223); } },
  { id: 'pintu', label: 'pintu', x: 168, y: 302, r: 36,
    mutations: [M('loud', s => s.doorOpen = true), M('loud', s => s.doorColor = '#3f7f4f')],
    paint(c, s) { c.fillStyle = '#5a3a22'; c.fillRect(140, 252, 56, 100);
      if (s.doorOpen) { c.fillStyle = '#2e2015'; c.fillRect(144, 256, 48, 96);
        c.fillStyle = s.doorColor; c.beginPath();
        c.moveTo(192, 256); c.lineTo(214, 266); c.lineTo(214, 352); c.lineTo(192, 352);
        c.closePath(); c.fill(); }
      else { c.fillStyle = s.doorColor; c.fillRect(144, 256, 48, 96);
        c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 2;
        c.strokeRect(152, 266, 32, 34); c.strokeRect(152, 310, 32, 34);
        c.fillStyle = '#e8c33c'; c.beginPath(); c.arc(186, 306, 4, 0, 7); c.fill(); } } },
  { id: 'jendela-kiri', label: 'jendela kiri', x: 96, y: 282, r: 32,
    mutations: [M('loud', s => s.curtainL = '#3f7fbf'), M('subtle', s => s.curtainL = '#f2a7c3')],
    paint(c, s) { window_(c, 68, 252, s.curtainL, false); } },
  { id: 'jendela-kanan', label: 'jendela kanan', x: 240, y: 282, r: 32,
    mutations: [M('loud', s => s.winROpen = true), M('loud', s => s.curtainR = '#f07f13')],
    paint(c, s) { window_(c, 212, 252, s.curtainR, s.winROpen); } },
  { id: 'pohon', label: 'pohon mangga', x: 452, y: 238, r: 58,
    mutations: [M('loud', s => s.leafColor = '#a8b545'),
                M('subtle', s => s.mangoCount = 8), M('subtle', s => s.mangoCount = 4)],
    paint(c, s) { c.fillStyle = '#7a4a2b'; c.fillRect(444, 268, 16, 84);
      c.fillStyle = s.leafColor;
      for (const [x, y, r] of [[452, 196, 52], [414, 228, 38], [490, 228, 38], [452, 240, 44]]) {
        c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
      c.fillStyle = '#f2b13c';
      const spots = [[424, 200], [452, 178], [482, 204], [438, 238], [470, 244], [452, 216], [408, 240], [496, 240]];
      for (const [x, y] of spots.slice(0, s.mangoCount)) {
        c.beginPath(); c.ellipse(x, y, 7, 9, 0, 0, 7); c.fill(); } } },
  { id: 'warung', label: 'warung', x: 356, y: 306, r: 48,
    mutations: [M('loud', s => s.awningColor = '#3f7fbf'),
                M('subtle', s => s.jarCount = 5), M('subtle', s => s.jarCount = 3)],
    paint(c, s) { c.fillStyle = '#a9744f'; c.fillRect(312, 300, 88, 52);
      c.fillStyle = '#8a5a33'; c.fillRect(306, 344, 100, 10);
      c.fillStyle = s.awningColor; c.beginPath();
      c.moveTo(304, 300); c.lineTo(316, 272); c.lineTo(396, 272); c.lineTo(408, 300);
      c.closePath(); c.fill();
      c.fillStyle = 'rgba(255,255,255,.75)';
      for (let i = 0; i < 4; i++) c.fillRect(320 + i * 20, 274, 9, 24);
      const jarCols = ['#e86a92', '#f2b13c', '#5ba8d9', '#7bc47f', '#b58ae0'];
      for (let i = 0; i < s.jarCount; i++) {
        c.fillStyle = jarCols[i]; c.fillRect(320 + i * 16, 320, 12, 22);
        c.fillStyle = '#5a3a22'; c.fillRect(320 + i * 16, 316, 12, 5); } } },
  { id: 'jemuran', label: 'jemuran', x: 330, y: 196, r: 52,
    mutations: [M('subtle', s => s.laundryCount = 5), M('subtle', s => s.laundryCount = 3)],
    paint(c, s) { c.strokeStyle = '#6b7a8a'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(284, 176); c.quadraticCurveTo(330, 190, 376, 176); c.stroke();
      const cols = ['#e86a92', '#5ba8d9', '#f2e3c9', '#7bc47f', '#f2b13c'];
      for (let i = 0; i < s.laundryCount; i++) { const x = 292 + i * 18;
        c.fillStyle = cols[i]; c.fillRect(x, 182 + Math.sin(i) * 2, 15, 26); } } },
  { id: 'umbul', label: 'umbul-umbul', x: 140, y: 116, r: 66,
    mutations: [M('subtle', s => s.flagCount = 8), M('subtle', s => s.flagCount = 6)],
    paint(c, s) { c.strokeStyle = '#6b7a8a'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(66, 96); c.quadraticCurveTo(140, 124, 214, 96); c.stroke();
      const cols = ['#d64541', '#f2b13c', '#3f7fbf', '#4e9a4e', '#e86a92', '#f07f13', '#7d5ba6', '#5ba8d9'];
      for (let i = 0; i < s.flagCount; i++) { const t = i / Math.max(1, s.flagCount - 1);
        const x = 74 + t * 132, y = 99 + Math.sin(t * Math.PI) * 13;
        c.fillStyle = cols[i % cols.length]; c.beginPath();
        c.moveTo(x, y); c.lineTo(x + 13, y + 2); c.lineTo(x + 6, y + 17); c.closePath(); c.fill(); } } },
  { id: 'becak', label: 'becak', x: 84, y: 402, r: 46,
    mutations: [M('loud', s => s.becakBody = '#3f7f4f'), M('loud', s => s.becakUmbrella = false)],
    paint(c, s) { wheel(c, 52, 428, 17); wheel(c, 116, 428, 17);
      c.fillStyle = s.becakBody; c.beginPath();
      c.moveTo(44, 428); c.lineTo(56, 392); c.lineTo(108, 392); c.lineTo(120, 428);
      c.closePath(); c.fill();
      c.fillStyle = '#f2e3c9'; c.fillRect(60, 398, 44, 16);
      if (s.becakUmbrella) { c.fillStyle = '#c94f4f'; c.beginPath();
        c.arc(84, 392, 38, Math.PI, 0); c.closePath(); c.fill();
        c.strokeStyle = '#5a3a22'; c.lineWidth = 3;
        c.beginPath(); c.moveTo(84, 392); c.lineTo(84, 356); c.stroke(); } } },
  { id: 'sepeda', label: 'sepeda', x: 500, y: 404, r: 42,
    mutations: [M('loud', s => s.bikeColor = '#3f7fbf'), M('subtle', s => s.bikeColor = '#8f1f14')],
    paint(c, s) { wheel(c, 472, 428, 18); wheel(c, 528, 428, 18);
      c.strokeStyle = s.bikeColor; c.lineWidth = 4; c.beginPath();
      c.moveTo(472, 428); c.lineTo(496, 396); c.lineTo(528, 428);
      c.moveTo(496, 396); c.lineTo(500, 428); c.moveTo(472, 428); c.lineTo(500, 428);
      c.moveTo(496, 396); c.lineTo(522, 394); c.stroke();
      c.strokeStyle = '#3a3a3a'; c.lineWidth = 3; c.beginPath();
      c.moveTo(488, 390); c.lineTo(504, 390); c.moveTo(522, 394); c.lineTo(526, 384); c.stroke(); } },
  { id: 'kucing', label: 'kucing oren', x: 286, y: 424, r: 30,
    mutations: [M('loud', s => s.catVisible = false), M('subtle', s => s.catFlip = true)],
    paint(c, s) { if (!s.catVisible) return;
      const d = s.catFlip ? -1 : 1;
      c.fillStyle = '#f08c2e';
      c.beginPath(); c.ellipse(this.x, this.y + 8, 20, 12, 0, 0, 7); c.fill();
      c.beginPath(); c.arc(this.x + 18 * d, this.y - 2, 11, 0, 7); c.fill();
      for (const e of [-7, 5]) { c.beginPath();
        c.moveTo(this.x + (18 + e) * d, this.y - 10);
        c.lineTo(this.x + (18 + e + 3) * d, this.y - 20);
        c.lineTo(this.x + (18 + e + 7) * d, this.y - 10); c.closePath(); c.fill(); }
      c.strokeStyle = '#f08c2e'; c.lineWidth = 5; c.beginPath();
      c.moveTo(this.x - 18 * d, this.y + 6);
      c.quadraticCurveTo(this.x - 30 * d, this.y - 8, this.x - 24 * d, this.y - 18); c.stroke();
      c.fillStyle = '#3a2a1a'; c.beginPath();
      c.arc(this.x + 22 * d, this.y - 3, 1.8, 0, 7); c.fill(); } },
  { id: 'ayam', label: 'ayam', x: 196, y: 430, r: 44,
    mutations: [M('subtle', s => s.chickenCount = 4), M('subtle', s => s.chickenCount = 2)],
    paint(c, s) { const spots = [[168, 434], [200, 426], [228, 436], [186, 448]].slice(0, s.chickenCount);
      for (const [x, y] of spots) {
        c.fillStyle = '#ffffff'; c.beginPath(); c.ellipse(x, y, 13, 10, 0, 0, 7); c.fill();
        c.beginPath(); c.arc(x + 11, y - 8, 6, 0, 7); c.fill();
        c.fillStyle = '#d64541'; c.beginPath(); c.arc(x + 11, y - 14, 3.5, 0, 7); c.fill();
        c.fillStyle = '#f2b13c'; c.beginPath();
        c.moveTo(x + 16, y - 8); c.lineTo(x + 22, y - 6); c.lineTo(x + 16, y - 4);
        c.closePath(); c.fill(); } } },
  { id: 'pot', label: 'pot bunga', x: 330, y: 428, r: 40,
    mutations: [M('loud', s => s.flowerColor = '#3f7fbf'), M('loud', s => s.flowerColor = '#f2c33c')],
    paint(c, s) { for (const x of [304, 330, 356]) {
        c.fillStyle = '#b5542d'; c.beginPath();
        c.moveTo(x - 11, 432); c.lineTo(x + 11, 432); c.lineTo(x + 8, 452); c.lineTo(x - 8, 452);
        c.closePath(); c.fill();
        c.strokeStyle = '#4e9a4e'; c.lineWidth = 3;
        for (const dx of [-7, 0, 7]) { c.beginPath();
          c.moveTo(x, 432); c.lineTo(x + dx, 416); c.stroke();
          c.fillStyle = s.flowerColor; c.beginPath();
          c.arc(x + dx, 413, 6, 0, 7); c.fill(); } } } },
  { id: 'lampu', label: 'lampu jalan', x: 36, y: 300, r: 34,
    mutations: [M('loud', s => s.lampOn = true)],
    paint(c, s) { c.strokeStyle = '#4a5560'; c.lineWidth = 5;
      c.beginPath(); c.moveTo(36, 352); c.lineTo(36, 262); c.lineTo(56, 262); c.stroke();
      if (s.lampOn) { const g = c.createRadialGradient(58, 272, 4, 58, 272, 42);
        g.addColorStop(0, 'rgba(255,220,120,.9)'); g.addColorStop(1, 'rgba(255,220,120,0)');
        c.fillStyle = g; c.beginPath(); c.arc(58, 272, 42, 0, 7); c.fill(); }
      c.fillStyle = s.lampOn ? '#ffd968' : '#cfd8dc';
      c.beginPath(); c.arc(58, 272, 9, 0, 7); c.fill();
      c.strokeStyle = '#4a5560'; c.lineWidth = 2; c.stroke(); } },
  { id: 'penunjuk', label: 'penunjuk pasar', x: 528, y: 318, r: 34,
    mutations: [M('loud', s => s.pasarDir = -1)],
    paint(c, s) { c.fillStyle = '#7a4a2b'; c.fillRect(524, 318, 8, 44);
      c.fillStyle = '#fff8e7'; c.strokeStyle = '#8a5a33'; c.lineWidth = 2;
      const x0 = s.pasarDir > 0 ? 492 : 500;
      c.beginPath(); c.moveTo(x0, 300); c.lineTo(x0 + 56, 300);
      c.lineTo(x0 + 56 + 12 * s.pasarDir, 311); c.lineTo(x0 + 56, 322);
      c.lineTo(x0, 322); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#6b3f1d'; c.font = 'bold 13px Georgia, serif';
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText('PASAR', x0 + 28, 312); } },
  { id: 'nenek', label: 'nenek', x: 128, y: 356, r: 34,
    mutations: [M('loud', s => s.nenekDress = contrast(s.nenekDress))],
    paint(c, s) { person(c, this.x, 392, s.nenekDress, '#d9d9d9', true); } },
  { id: 'ayah', label: 'ayah', x: 196, y: 352, r: 36,
    mutations: [M('loud', s => s.ayahShirt = '#c0392b'), M('subtle', s => s.ayahShirt = '#33587d')],
    paint(c, s) { person(c, this.x, 392, s.ayahShirt, '#3a2a1a', false); } },
  { id: 'ibu', label: 'ibu', x: 252, y: 356, r: 34,
    mutations: [M('loud', s => s.ibuDress = contrast(s.ibuDress))],
    paint(c, s) { person(c, this.x, 392, s.ibuDress, '#2e2015', true); } },
  { id: 'anak', label: 'anak bertopi', x: 306, y: 368, r: 30,
    mutations: [M('loud', s => s.kidHat = '#3f7f4f'), M('loud', s => s.kidShirt = '#c0392b')],
    paint(c, s) { person(c, this.x, 396, s.kidShirt, '#2e2015', false, 0.78);
      c.fillStyle = s.kidHat; c.beginPath();
      c.arc(this.x, 396 - 52, 13, Math.PI, 0); c.fill();
      c.fillRect(this.x - 16, 396 - 54, 32, 4); } },
  { id: 'ember', label: 'ember sumur', x: 428, y: 428, r: 28,
    mutations: [M('loud', s => s.bucketVisible = false)],
    paint(c, s) { if (!s.bucketVisible) return;
      c.fillStyle = '#5ba8d9'; c.beginPath();
      c.moveTo(414, 416); c.lineTo(442, 416); c.lineTo(438, 446); c.lineTo(418, 446);
      c.closePath(); c.fill();
      c.strokeStyle = '#3a6a8a'; c.lineWidth = 2.5; c.beginPath();
      c.arc(428, 416, 13, Math.PI, 0); c.stroke();
      c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(416, 422, 24, 4); } },
  { id: 'batu', label: 'batu setapak', x: 150, y: 452, r: 52,
    mutations: [M('subtle', s => s.stoneCount = 6), M('subtle', s => s.stoneCount = 4)],
    paint(c, s) { c.fillStyle = '#b8b0a0';
      const spots = [[96, 452], [126, 458], [156, 450], [186, 458], [214, 452], [240, 458]];
      for (const [x, y] of spots.slice(0, s.stoneCount)) {
        c.beginPath(); c.ellipse(x, y, 13, 6, 0, 0, 7); c.fill(); } } },
];

function contrast(color) {
  const map = { '#7d5ba6': '#e8a33c', '#5b8a72': '#c94f7c', '#a65b7d': '#3f7fbf',
                '#d97b4f': '#3f7fbf', '#c94f7c': '#4e9a4e', '#4f9a8a': '#c0392b' };
  return map[color] || '#c0392b';
}

function window_(c, x, y, curtain, open) {
  c.fillStyle = '#5a3a22'; c.fillRect(x, y, 56, 60);
  if (open) { c.fillStyle = '#241a10'; c.fillRect(x + 4, y + 4, 48, 52); }
  else { c.fillStyle = '#cfe8f5'; c.fillRect(x + 4, y + 4, 48, 52);
    c.fillStyle = curtain;
    c.fillRect(x + 4, y + 4, 15, 52); c.fillRect(x + 37, y + 4, 15, 52);
    c.fillRect(x + 4, y + 4, 48, 9); }
  c.strokeStyle = '#5a3a22'; c.lineWidth = 3;
  c.beginPath(); c.moveTo(x + 28, y); c.lineTo(x + 28, y + 60); c.stroke();
}

function wheel(c, x, y, r) {
  c.strokeStyle = '#3a3a3a'; c.lineWidth = 3.5;
  c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke();
  c.lineWidth = 1.5;
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 4;
    c.beginPath(); c.moveTo(x - Math.cos(a) * r, y - Math.sin(a) * r);
    c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); c.stroke(); }
}

function person(c, x, feetY, clothes, hair, skirt, scale = 1) {
  const h = 78 * scale, headR = 13 * scale, headY = feetY - h + headR;
  c.fillStyle = '#e8b58a';
  c.beginPath(); c.arc(x, headY, headR, 0, 7); c.fill();
  c.fillStyle = hair;
  c.beginPath(); c.arc(x, headY - 2 * scale, headR, Math.PI * 0.95, Math.PI * 2.05); c.fill();
  if (skirt) { c.fillStyle = hair;
    c.beginPath(); c.arc(x, headY - headR - 2, 6 * scale, 0, 7); c.fill(); }
  c.fillStyle = clothes;
  if (skirt) { c.beginPath();
    c.moveTo(x - 10 * scale, headY + headR);
    c.lineTo(x + 10 * scale, headY + headR);
    c.lineTo(x + 17 * scale, feetY - 6 * scale);
    c.lineTo(x - 17 * scale, feetY - 6 * scale);
    c.closePath(); c.fill(); }
  else { c.fillRect(x - 11 * scale, headY + headR, 22 * scale, 30 * scale);
    c.fillStyle = '#4a4a5a';
    c.fillRect(x - 10 * scale, feetY - 26 * scale, 8 * scale, 26 * scale);
    c.fillRect(x + 2 * scale, feetY - 26 * scale, 8 * scale, 26 * scale); }
  c.strokeStyle = clothes; c.lineWidth = 6 * scale; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x - 11 * scale, headY + headR + 6 * scale);
  c.lineTo(x - 18 * scale, headY + headR + 26 * scale);
  c.moveTo(x + 11 * scale, headY + headR + 6 * scale);
  c.lineTo(x + 18 * scale, headY + headR + 26 * scale); c.stroke();
  c.fillStyle = '#3a2a1a';
  c.beginPath(); c.arc(x - 4.5 * scale, headY + 1, 1.6, 0, 7);
  c.arc(x + 4.5 * scale, headY + 1, 1.6, 0, 7); c.fill();
  c.strokeStyle = '#a05a3a'; c.lineWidth = 1.6; c.beginPath();
  c.arc(x, headY + 4 * scale, 4.5 * scale, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke();
}

// Latar tak bermutasi + urutan gambar langit ke tanah.
export function paintScene(c, s) {
  const g = c.createLinearGradient(0, 0, 0, 470);
  g.addColorStop(0, s.skyTop); g.addColorStop(0.62, s.skyBot); g.addColorStop(0.63, '#9ccb7a');
  g.addColorStop(1, '#7ab35c');
  c.fillStyle = g; c.fillRect(0, 0, 560, 470);
  c.fillStyle = 'rgba(90,140,90,.45)';
  c.beginPath(); c.moveTo(0, 300);
  c.quadraticCurveTo(120, 238, 260, 292);
  c.quadraticCurveTo(400, 238, 560, 296);
  c.lineTo(560, 350); c.lineTo(0, 350); c.closePath(); c.fill();
  // dinding rumah
  c.fillStyle = s.wallColor; c.fillRect(64, 196, 208, 156);
  c.strokeStyle = 'rgba(120,84,50,.35)'; c.lineWidth = 2; c.strokeRect(64, 196, 208, 156);
  // pagar bambu kanan
  c.strokeStyle = '#b59a5e'; c.lineWidth = 4;
  for (let x = 408; x <= 548; x += 14) {
    c.beginPath(); c.moveTo(x, 352); c.lineTo(x, 306); c.stroke(); }
  c.lineWidth = 3; c.beginPath();
  c.moveTo(404, 320); c.lineTo(552, 320); c.moveTo(404, 340); c.lineTo(552, 340); c.stroke();
  // jalan tanah
  c.fillStyle = 'rgba(196,164,110,.65)';
  c.beginPath(); c.ellipse(280, 446, 300, 30, 0, 0, 7); c.fill();
  for (const el of ELEMENTS) el.paint(c, s);
}
