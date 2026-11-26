// The Robot Vacuum's Best Excuse — make.fun entry.
// Writes one line, the excuse a robot vacuum gives for missing a spot,
// to /output/entry.txt. Node 22, no dependencies.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  "I left that spot dirty on purpose — if I clean everything, you'll start expecting it every day.";

// Gate: 1 to 140 characters, single line, not only whitespace.
const chars = [...LINE].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry must be 1-140 characters, got ${chars}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
chmodSync("/output/entry.txt", 0o644);
