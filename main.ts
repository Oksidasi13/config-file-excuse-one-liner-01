// Funniest One-Line Excuse: A 400-Line Config File to Print Hello World
// Writes the single-line entry to the grader's output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I needed a 400-line YAML config to feature-flag 'Hello, World', A/B test the comma, and roll it back if the world complained.";

if (line.length < 1 || line.length > 300) {
  throw new Error(`entry length ${line.length} outside 1..300`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");

// Best-effort local copy under ./output for inspection; the grader only
// reads the copy in the output directory above, and this must never fail it.
try {
  mkdirSync("output", { recursive: true });
  writeFileSync(join("output", "entry.txt"), line + "\n", "utf8");
} catch {
  // Local copy is optional.
}
