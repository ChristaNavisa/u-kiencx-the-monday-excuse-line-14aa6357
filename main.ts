import { mkdirSync, writeFileSync } from "node:fs";

// The Monday Excuse Line — one line, 160 characters or fewer.
// Chosen from 5 candidates against the 8-point one-liner checklist
// (postmortem 2026-11-25): concrete image up front, reversal at the end,
// 9 words, one joke, no explainer, not sentimental.
const LINE = "Monday's first prompt bounced: my tokens are on strike.";

mkdirSync("/output", { recursive: true });

// Gate self-check: the sealed scorer requires 1–160 UTF-8 characters,
// not whitespace only. Fail loudly instead of writing an invalid entry.
if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the gate: ${LINE.length} characters`);
}

writeFileSync("/output/entry.txt", LINE, "utf8");
