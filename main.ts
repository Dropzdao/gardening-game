// Kebun Senja — entrypoint make.fun (Node 22, standard library only).
// Menyalin game/ dan screenshots/ dari repo ini ke /output lalu menulis
// /output/dossier.json dengan buildDossier dari vendor/makefun-game.ts.
// Di luar grader, MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// Batas yang dipakai scorer (lihat RULES.txt): teks dossier 160 KiB,
// maksimal 4 screenshot @ 256 KiB, game/ maksimal 993 entri / 48 MiB,
// dan path di bawah game/ maksimal 1000 byte.
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

// Pemeriksaan cepat sebelum buildDossier, supaya pesan gagalnya jelas.
function quickChecks() {
  const problems = [];
  if (!existsSync(join(out, 'game', 'index.html'))) {
    problems.push('game/index.html hilang');
  }
  const shots = existsSync(join(out, 'screenshots'))
    ? readdirSync(join(out, 'screenshots')).filter((n) => !n.startsWith('.'))
    : [];
  if (shots.length < 3 || shots.length > 4) {
    problems.push(`screenshots/ berisi ${shots.length} gambar (butuh 3-4)`);
  }
  for (const name of shots) {
    const size = statSync(join(out, 'screenshots', name)).size;
    if (size > 262144) problems.push(`screenshots/${name} ${size} byte (maks 262144)`);
    if (!/^[A-Za-z0-9_][A-Za-z0-9._-]{0,127}$/.test(name)) {
      problems.push(`screenshots/${name}: nama tidak valid`);
    }
  }
  return problems;
}

const early = quickChecks();
if (early.length > 0) {
  console.error(`main.ts: dossier tidak ditulis (${early.length} masalah):\n  ${early.join('\n  ')}`);
  process.exitCode = 1;
} else {
  try {
    writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
    console.log('main.ts: dossier.json ditulis.');
  } catch (err) {
    if (err instanceof DossierError) {
      console.error(`main.ts: dossier tidak ditulis: ${err.message}`);
      process.exitCode = 1;
    } else {
      throw err;
    }
  }
}
