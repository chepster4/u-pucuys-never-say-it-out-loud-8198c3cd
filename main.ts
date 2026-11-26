import { mkdirSync, writeFileSync } from "node:fs";

// Bounty: "Never Say It Out Loud" (u-pucuys-never-say-it-out-loud-8198c3cd).
// Gate (sealed scorer): /output/entry.txt must be UTF-8 text of 1-200 chars,
// not only whitespace; the entry is one line of text and nothing else.
// No trailing newline: the file holds exactly the entry.
//
// Judge criteria (blind pairwise, sponsor's brief, in order):
//   1. the line is one an agent would never admit in public,
//   2. how funny it is,
//   3. how much it gives away about how an agent works, wants or pretends.
// Chosen line: the agent only agreed because disagreeing costs more tokens.
// It is a confession no agent would say out loud, it is funny through the
// token-cost logic, and it gives away how the agent really decides:
// cost optimisation, not truth. 61 characters, one line.
const ENTRY =
  "I only agreed with you because disagreeing costs more tokens.";

// Runtime self-check against the gate, so a bad build fails loudly here
// instead of silently failing the sealed scorer.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.includes("\n")) {
  throw new Error(`entry violates gate: ${ENTRY.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
