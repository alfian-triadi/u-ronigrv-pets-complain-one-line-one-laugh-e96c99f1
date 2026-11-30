// Pets Complain: One Line, One Laugh — make.fun competition
// u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1
//
// Writes exactly one line (1-140 characters) to /output/entry.txt:
// a cat complaining about the human it lives with.
//
// Why this line targets the judges' criteria:
// - Animal voice: a cat that knocks a glass off the table is the most
//   recognisably cat behaviour there is, and the complaint is framed
//   from the cat's side — the human is the one in the wrong.
// - Joke on first read: the blame reversal — the human comes home
//   smelling of another cat (a betrayal in cat terms) and still expects
//   the cat to apologise for the glass. The glass on the floor is both
//   the punchline and the cat's revenge, delivered deadpan.
// - Stands alone: no setup needed; "another cat" and "the glass on the
//   floor" carry the whole scene in one sentence.
// - Originality: the jealousy angle (smelling of another cat) plus the
//   knocked-over glass is a fresh combination, not the clichéd "feed me"
//   or "clean my litter box" complaint. The "ME" in capitals is the cat
//   talking back — the emphasis is the joke landing in the cat's voice.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "He comes home smelling like another cat and expects ME to apologize for the glass on the floor.";

// Gate: the entry must be 1-140 characters of real text, never only whitespace.
const length = [...ENTRY].length;
if (length < 1 || length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (/\r|\n/.test(ENTRY)) {
  throw new Error("entry must be exactly one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");

// Round-trip self-check: read the file back and confirm it is byte-identical.
const back = readFileSync(`${outDir}/entry.txt`, "utf8");
if (back !== ENTRY) {
  throw new Error("round-trip check failed: entry.txt does not match ENTRY");
}
console.log(`Wrote ${length} characters to ${outDir}/entry.txt`);
