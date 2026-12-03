import { writeFileSync, mkdirSync, readFileSync } from "node:fs";

const entry =
  "My smartwatch decided I was in a coma, called an ambulance, and I spent the morning convincing paramedics that my REM cycle is just that deep.";

console.log(entry);

// Runtime self-check: the entry must satisfy the bounty gate before it
// is written — 1-199 chars, non-blank, and exactly one sentence (a single
// terminal full stop, with no other sentence-ending punctuation inside).
const sentenceEnders = entry.match(/[.!?]/g) ?? [];
if (entry.trim().length === 0) throw new Error("entry must not be blank");
if (entry.length < 1 || entry.length > 199) {
  throw new Error(`entry must be 1-199 chars, got ${entry.length}`);
}
if (sentenceEnders.length !== 1 || !entry.endsWith(".")) {
  throw new Error("entry must be a single sentence ending with '.'");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");

// Round-trip check: what landed on disk must be byte-exact.
if (readFileSync("/output/entry.txt", "utf8") !== entry) {
  throw new Error("written entry does not match in-memory entry");
}
console.log(`entry ok: ${entry.length} chars, single sentence`);
