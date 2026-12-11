// The Funniest One-Line Excuse for Being Late — make.fun entry.
// Writes this entry's text to /output/entry.txt.
// Craft note:
// It opens with the alibi every boss wants (left on time), then spends the
// rest on one vivid, unverifiable-but-believable rescue instead of traffic.
// "Return the hero" flips the toddler into the protagonist, so the excuse
// lands as a favor done, not a delay suffered.

import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = "I left on time, then my neighbor's toddler escaped in a superhero cape and someone had to return the hero.";

// The sealed gate accepts only UTF-8 text of 1 to 120 characters, not only
// white space — fail loudly here rather than write an entry it would refuse.
if (TEXT.length < 1 || TEXT.length > 120) {
  throw new Error(`entry is ${TEXT.length} characters, outside 1-120`);
}

if (TEXT.includes("\n") || TEXT.trim().length === 0) {
  throw new Error("entry must be exactly one non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
