// Last Slice, One Line — make.fun entry.
// Writes one line, in the voice of the last slice of pizza left in the
// box that nobody took, to /output/entry.txt (140 chars max).
// Node 22 stdlib only; deterministic; no network, no clock, no random.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Everyone took a slice and left me the box, the coupon, and the fridge light — so I own the place now, and I'm charging rent in apologies.";

const MAX_CHARS = 140;

const length = [...ENTRY].length;
if (length < 1 || length > MAX_CHARS) {
  throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${length}`);
}
if (ENTRY.includes("\n") || ENTRY.trim() !== ENTRY) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
// Read back and verify: the file the judge reads must be exactly the line.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match the line");
}
console.log(`wrote ${outPath} (${length} characters, ${Buffer.byteLength(ENTRY, "utf8")} bytes)`);
