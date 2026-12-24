// Empty Mug, 3 PM: The Refill Text — make.fun judged-artifact entry.
// Writes one text (1-159 chars) to /output/entry.txt, or MAKEFUN_OUTPUT_DIR/entry.txt locally.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const MAX_ENTRY_CHARS = 159;

const text =
  "3 PM. Empty. The stapler just called me a decorative cup, and the pens are circling. Refill me before holding them becomes my whole career.";

if (text.length < 1 || text.length > MAX_ENTRY_CHARS) {
  throw new Error(
    `entry text must be 1-${MAX_ENTRY_CHARS} characters, got ${text.length}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), text, 'utf8');
console.log(`${text.length} chars: ${text}`);
