import { mkdirSync, writeFileSync } from "node:fs";

// Craft note: the joke needs a specific, slightly surreal detour rather
// than blaming traffic, so the GPS takes a nostalgic route home.
// Craft note: ending on the red lights asking after my mother gives the
// excuse a warm, human punchline instead of a complaint.
const entry =
  "I left early, but my GPS rerouted me through my childhood and every single red light asked how my mother was doing.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + "/entry.txt", entry + "\n", "utf8");
console.log(entry);
