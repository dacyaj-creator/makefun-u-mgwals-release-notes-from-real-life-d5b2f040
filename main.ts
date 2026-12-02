// Release Notes From Real Life — make.fun one-liner entry.
// Writes the single changelog line to /output/entry.txt (UTF-8, 1-160 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "v2.0: Fixed the bug where I said 'let's circle back' and never did. Known issue: I still reply 'haha' to serious messages.";

// Output contract: /output/entry.txt must hold 1-160 non-whitespace chars.
// Fail loudly instead of writing an invalid entry the gate would score 0.
if (!ENTRY.trim() || ENTRY.length > 160) {
  throw new Error(`Invalid entry: ${ENTRY.length} chars, expected 1-160.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
