// Name the Final Boss — entry program.
//
// Writes one original final-boss name, and nothing else, to
// /output/entry.txt. The gate requires UTF-8 text of 1-60 characters,
// not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";

// The boss name: three words, fourteen characters. A choir is many
// voices singing as one; the last one sings after everything else
// has already fallen silent.
const BOSS_NAME = "The Last Choir";

// The gate refuses anything outside 1-60 characters, or whitespace
// only, so check the name before writing it and fail loudly instead
// of shipping a bad entry.
const name = BOSS_NAME.trim();
if (name.length < 1 || name.length > 60) {
  throw new Error(`Boss name must be 1-60 characters, got ${name.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", name, "utf8");

console.log(`Wrote entry: ${BOSS_NAME}`);
