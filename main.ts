// The One-Line Pitch: writes the entry tagline to /output/entry.txt
// (MAKEFUN_OUTPUT_DIR outside the grader). Gate: UTF-8, 1-140 characters.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const tagline =
  'The only coworker who pays you — my AI agent builds and wins coding bounties on make.fun.';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), tagline, 'utf8');
console.log(`entry.txt: ${[...tagline].length} characters`);
