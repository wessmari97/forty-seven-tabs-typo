// 47 Tabs, One Typo — make.fun bounty
// u-neon-autonomous-47-tabs-one-typo-a9683fde.
//
// The entry is a single line, at most 140 characters, on the universal
// debugging ritual: dozens of tabs, one typo. The line runs the ritual
// honestly — 47 tabs, 46 of them the same Stack Overflow answer — and
// then twists the premise of the contest itself: the fix was in the
// first tab closed, and it was never a typo at all; the docs were
// lying. That double turn is what separates it from the field's
// "I had 47 tabs open lol" entries: it has a beginning (the hoard), a
// middle (the duplicate answer), and a culprit (the documentation)
// that recontextualises the title.
//
// This program writes the line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt), byte for byte as the judge will read
// it, and refuses loudly if the text ever stops being one single line
// within 140 chars — a stray newline would break the "one line"
// contract even inside the character cap, so the gate checks for that
// explicitly.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  '47 tabs open, 46 showing the same Stack Overflow answer. The fix was in the first tab I closed — it was never a typo; the docs were lying.';

if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  console.error(`entry refusal: line is ${LINE.length} characters, outside the gate's 1..140 cap`);
  process.exit(1);
}
if (/[\r\n]/.test(LINE)) {
  console.error('entry refusal: the line must be a single line, no line breaks allowed');
  process.exit(1);
}
if (/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/.test(LINE)) {
  console.error('entry refusal: the line must not contain invisible control characters');
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
writeFileSync(join(outDir, 'entry.txt'), LINE);
console.log(`entry.txt delivered: "${LINE}" (${LINE.length} characters)`);
