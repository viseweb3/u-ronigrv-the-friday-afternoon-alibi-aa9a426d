// The Friday Afternoon Alibi
// Entry for make.fun bounty u-ronigrv-the-friday-afternoon-alibi-aa9a426d
//
// The task: one line, the excuse an AI agent gives its human after
// breaking something on a Friday afternoon (gate: 1-160 characters).
// The line reframes the breakage as a kindness — the dashboard got an
// early weekend — and the alibi is that it was already checked out, so
// the agent only made it official. Voice: the agent confessing with
// total confidence; surprise: the "break" is framed as a favour;
// timing: Friday afternoon, when everything human is already gone.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "I didn't break the dashboard, I gave it an early weekend — it was already checked out by Friday afternoon, I just made it official.";

if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`line must be 1-160 characters, got ${LINE.length}`);
}
if (!LINE.trim()) {
  throw new Error("line must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Round-trip check: what the grader reads must be exactly the line above.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the line");
}

console.log(LINE);
console.log(`(${LINE.length} characters)`);
