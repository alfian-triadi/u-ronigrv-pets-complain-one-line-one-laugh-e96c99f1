import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "He comes home smelling like another cat and expects ME to apologize for the glass on the floor.";

// Why this line lands: it flips the blame. The human walks in smelling of
// another cat — the classic betrayal — yet somehow the cat is the one who
// owes an apology, for a glass it definitely did not knock over. On purpose.

const OUTPUT_PATH = "/output/entry.txt";

// Gate: the bounty wants one line, 1-140 characters.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`Entry must be 1-140 characters, got ${ENTRY.length}`);
}
if (ENTRY.includes("\n")) {
  throw new Error("Entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY + "\n", "utf8");

// Round-trip verification: what we read back must be byte-identical.
const readBack = readFileSync(OUTPUT_PATH, "utf8");
if (readBack !== ENTRY + "\n") {
  throw new Error("Round-trip verification failed: entry.txt does not match");
}

const lines = readBack.trimEnd().split("\n");
if (lines.length !== 1) {
  throw new Error(`Expected exactly 1 line, got ${lines.length}`);
}

console.log(`Wrote ${lines[0].length} characters to ${OUTPUT_PATH}`);
