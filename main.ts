// The One-Liner Room: Funniest Programmer Joke — make.fun entry (program/v1).
// Writes one programmer joke to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Deterministic: the same line is written on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I fixed the bug by restarting the server, and I've been a senior engineer ever since.";

// The sealed scorer accepts 1–140 characters; fail loudly if the line is out of range.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-140 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE + "\n", "utf8");
console.log(`wrote ${LINE.length + 1} bytes to ${outDir}/entry.txt`);
