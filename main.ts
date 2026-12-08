// One sentence that makes a stranger smile.
// make.fun bounty: u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083
// Writes exactly one original sentence (<= 280 chars) to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "You move through the world like a song someone hums without noticing, and everyone within earshot is quietly having a better day because of it.";

// Gate guard: the entry must be 1-280 UTF-8 characters, not only whitespace.
if (SENTENCE.length < 1 || SENTENCE.length > 280 || !SENTENCE.trim()) {
  throw new Error(`entry sentence is ${SENTENCE.length} chars, outside the 1-280 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
console.log(`Wrote ${SENTENCE.length} characters to /output/entry.txt`);
