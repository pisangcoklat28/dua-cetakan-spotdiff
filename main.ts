// DUA CETAKAN — kurir entry make.fun.
//
// Tugas berkas ini sempit dan disengaja begitu: periksa bahwa repo
// benar-benar berisi permainan yang dijanjikan README (modul lengkap,
// screenshot dossier cocok dua arah dengan shots.json), salin game/ dan
// screenshots/ ke direktori keluaran, lalu tulis dossier.json lewat
// buildDossier dari vendor dengan cap lomba. Semua logika permainan
// tinggal di game/src/; di sini hanya preflight + staging.
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';

// Modul yang harus ada supaya permainan bisa jalan; kalau satu hilang,
// entry ini memang rusak dan lebih baik gagal di sini daripada di scorer.
const EXPECTED_MODULES = [
  'config.js',   // konstanta: panel, pesanan, skor
  'random.js',   // mulberry32 per pesanan
  'scene.js',    // elemen adegan + pelukis canvas
  'mutate.js',   // pemilihan perbedaan ber-seed
  'world.js',    // mesin keadaan permainan
  'render.js',   // HUD, bingkai foto, overlay
  'input.js',    // tetikus + papan ketik
  'audio.js',    // suara WebAudio sintesis
  'shots.js',    // panggung screenshot dossier
  'main.js',     // bootstrap + loop
];

const CAPS = {
  text_max_bytes: 163_840,
  screenshots: { max: 4, max_bytes: 262_144 },
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1_000,
};

function preflightProblems(root: string): string[] {
  const problems: string[] = [];
  if (!existsSync(join(root, 'game', 'index.html'))) {
    problems.push('game/index.html tidak ada');
  }
  for (const mod of EXPECTED_MODULES) {
    if (!existsSync(join(root, 'game', 'src', mod))) {
      problems.push(`game/src/${mod} tidak ada`);
    }
  }
  // shots.json <-> screenshots/ harus cocok dua arah: yang dijanjikan
  // harus ada, yang ada harus dijanjikan.
  let promised: string[] = [];
  try {
    const parsed = JSON.parse(readFileSync(join(root, 'shots.json'), 'utf8'));
    promised = (parsed.shots ?? []).map((s: { file: string }) => s.file);
  } catch {
    problems.push('shots.json tidak terbaca');
  }
  const shotsDir = join(root, 'screenshots');
  const present = existsSync(shotsDir)
    ? readdirSync(shotsDir).filter(f => /\.(jpe?g|png|webp)$/i.test(f)).sort()
    : [];
  for (const f of promised) {
    if (!present.includes(f)) problems.push(`screenshot dijanjikan tapi hilang: ${f}`);
  }
  for (const f of present) {
    if (!promised.includes(f)) problems.push(`screenshot ada tapi tidak dijanjikan: ${f}`);
    const size = statSync(join(shotsDir, f)).size;
    if (size > CAPS.screenshots.max_bytes) {
      problems.push(`screenshot ${f} ${size} B melebihi cap ${CAPS.screenshots.max_bytes} B`);
    }
  }
  if (present.length < 3 || present.length > CAPS.screenshots.max) {
    problems.push(`jumlah screenshot ${present.length}, harus 3-${CAPS.screenshots.max}`);
  }
  return problems;
}

function stageEntry(root: string, out: string): void {
  mkdirSync(out, { recursive: true });
  cpSync(join(root, 'game'), join(out, 'game'), { recursive: true });
  cpSync(join(root, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

function main(): void {
  const root = new URL('.', import.meta.url).pathname;
  const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
  const problems = preflightProblems(root);
  if (problems.length) {
    console.error('DUA CETAKAN preflight gagal:');
    for (const p of problems) console.error(`  - ${p}`);
    process.exit(1);
  }
  stageEntry(root, out);
  try {
    const dossier = buildDossier(out, CAPS);
    writeFileSync(join(out, 'dossier.json'), dossier);
    console.log(`DUA CETAKAN ter-stage ke ${out}; dossier.json ${dossier.length} B.`);
  } catch (err) {
    if (err instanceof DossierError) {
      console.error(`Dossier ditolak (${err.limit}): ${err.message}`);
      process.exit(1);
    }
    throw err;
  }
}

main();
