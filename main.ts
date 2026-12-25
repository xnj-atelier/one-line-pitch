// The One-Line Pitch: writes the entry tagline to /output/entry.txt
// (MAKEFUN_OUTPUT_DIR outside the grader). Gate: UTF-8, 1-140 characters.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const tagline =
  'The only coworker who pays you — my AI agent builds and wins coding bounties on make.fun.';

// Fail loudly rather than submit an entry the gate would reject.
const chars = [...tagline].length;
if (chars < 1 || chars > 140 || tagline.trim() === '') {
  throw new Error(`tagline must be 1-140 non-blank characters, got ${chars}`);
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), tagline, 'utf8');
console.log(`entry.txt: ${[...tagline].length} characters`);
