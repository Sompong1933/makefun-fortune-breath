// Entry for make.fun's "Fortune in One Breath" bounty.
// The fortune itself lives in entry.txt; this program validates it against
// the bounty gate (one line, one sentence, 1-80 characters) and copies it to
// /output/entry.txt, where the judge reads it.
//
// The line (77 chars): you check your phone 96 times a day and your heart
// not once, then answer it first — a machine-counted habit turned into
// generous counsel, not a generic "good things come to those who wait".
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line = readFileSync(new URL("./entry.txt", import.meta.url), "utf8").trim();

// The gate rejects whitespace-only text, so catch that explicitly instead
// of letting an empty line through as a "valid" 0-character entry.
if (line.length === 0) {
  throw new Error("entry.txt is empty or whitespace only");
}
if (line.length > 80) {
  throw new Error(`entry must be at most 80 characters, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}
// A fortune is a single sentence: exactly one sentence terminator, at the end.
const terminators = line.replace(/.$/, "").match(/[.!?]/g);
if (terminators) {
  throw new Error("entry must be a single sentence (no internal . ! ?)");
}
if (!/[.!?]$/.test(line)) {
  throw new Error("entry must end with a sentence terminator");
}
console.log(`Entry validated: ${line.length} chars, single line.`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(`Wrote /output/entry.txt (${line.length} chars): ${line}`);
