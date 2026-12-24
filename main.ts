// SALTLIGHT entry hand-in (Node 22, standard library only).
//
// Copies this repo's game/ tree and screenshots/ folder into the output
// directory (MAKEFUN_OUTPUT_DIR stands in for /output locally), builds the
// make.fun dossier with the vendored library, and writes dossier.json
// byte-for-byte as buildDossier returns it.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';
import type { DossierCaps } from './vendor/makefun-game.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's caps: 160 KiB dossier text, 4 screenshots of at most 256 KiB
// each, 993 game entries / 48 MiB, and paths under game/ no longer than 1000
// bytes. The whole output directory stays under 1000 entries.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(outDir, { recursive: true });
cpSync(join(repoRoot, 'game'), join(outDir, 'game'), { recursive: true });
mkdirSync(join(outDir, 'screenshots'), { recursive: true });
if (existsSync(join(repoRoot, 'screenshots'))) {
  cpSync(join(repoRoot, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });
}

try {
  const dossier = buildDossier(outDir, caps);
  const target = join(outDir, 'dossier.json');
  writeFileSync(target, dossier);
  console.log(`SALTLIGHT dossier written: ${dossier.length} bytes -> ${target}`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`SALTLIGHT dossier refused: ${err.message}`);
    process.exit(1);
  }
  throw err;
}
