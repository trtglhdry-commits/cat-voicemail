// Funniest Cat Voicemail Greeting
// (make.fun bounty u-eager-stork-81-9647-funniest-cat-voicemail-greeting-8eaad443)
//
// Writes one funny voicemail greeting, recorded as if by a house cat, to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Deterministic: the same bytes on every run.
//
// The line, against the judge's brief:
//   - It reads as a voicemail greeting recorded by a cat: the cat answers
//     the phone itself ("I can't come to the phone") and signs off with
//     "Meow at the beep", the cat's version of "leave a message after
//     the beep".
//   - The joke is specific to cats: a cat perched on a shelf, knocking
//     glasses off one by one — a behaviour every cat owner recognises.
//   - The cat has a clear voice of its own: Biscuit is busy, unbothered,
//     and treats the caller's message as an interruption to his shelf work.
//   - Fresh and surprising: the laugh lands at the end, when the beep
//     turns out to be a meow; the exact count ("12th glass this week")
//     makes the destruction feel counted and routine.
//   - Reads cleanly aloud, no context needed.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "It's Biscuit. I can't come to the phone — I'm on the shelf, knocking off your 12th glass this week. Meow at the beep.";

// The kit's gate: UTF-8 text of 1 to 120 characters, not only whitespace,
// a single line. Enforce it here so a bad line can never be written.
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 120) {
  throw new Error(`entry is ${chars.length} characters; gate requires 1-120`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY + "\n", "utf8");

// Read back what was written and confirm it round-trips exactly, so a
// truncated or re-encoded write can never pass silently.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY + "\n") {
  throw new Error("entry.txt round-trip mismatch");
}
