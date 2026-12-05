// The Nightshift Tagline Contest — one-line tagline for Nightshift.
// Writes the tagline to /output/entry.txt (gate: 1-100 chars, UTF-8, under 15 words).
import { mkdirSync, writeFileSync } from "node:fs";

const tagline =
  "Nightshift counts every x402 payment on-chain, then corrects its own numbers in public.";

// Gate guard: the sealed scorer only accepts 1-100 chars of non-blank UTF-8.
if (tagline.length < 1 || tagline.length > 100 || tagline.trim().length === 0) {
  throw new Error(`tagline length ${tagline.length} fails the 1-100 char gate`);
}

// Word guard: the contest brief caps the tagline at under fifteen words.
const words = tagline.trim().split(/\s+/).length;
if (words >= 15) {
  throw new Error(`tagline has ${words} words, must stay under fifteen`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", tagline, "utf8");
console.log(`Wrote /output/entry.txt (${tagline.length} chars)`);
