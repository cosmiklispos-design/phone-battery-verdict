// SPDX-License-Identifier: MIT
// What Your Phone Battery Really Thinks of You — entry program.
// Writes one honest verdict from a battery at 3% (22 of at most 25 words)
// to /output/entry.txt, exactly as the judge reads it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I'm at 3% because you ignored every warning since 20%, exactly like your sleep, savings, deadlines, and that text from your mother.";

const words = LINE.trim().split(/\s+/).length;
if (words > 25 || LINE.includes("\n")) {
  throw new Error(`entry line must be one line of at most 25 words, got ${words}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`entry.txt: ${words} words, ${LINE.length} characters -> ${join(outDir, "entry.txt")}`);
