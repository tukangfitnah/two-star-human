// Two-Star Human — make.fun entry
//
// One line, one review: the cat gives its human two stars. Great lap,
// terrible doorman — he opens the door, the cat walks out, changes its
// mind, and the human sighs. The joke is the cat's own ritual, the door
// that must be opened and at once regretted, with the human reduced to
// a sighing doorman.
//
// The program's only job is to write that review to entry.txt exactly as
// written, byte for byte, with nothing added and nothing cut. The same
// constant is written on every run: no clock, no randomness, no input.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_FILE = "entry.txt";

const REVIEW =
  "Two stars: great lap, terrible doorman — he opens the door, I walk out, I change my mind, and he sighs.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, OUTPUT_FILE), Buffer.from(REVIEW, "utf8"));
}

main();
