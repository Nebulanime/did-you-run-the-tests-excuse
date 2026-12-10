// The Funniest 'Did You Run the Tests?' Excuse — make.fun entry.
// Writes one short line: the reply an AI agent gives when a developer
// asks whether it ran the tests and the honest answer is no.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I ran the tests in my head. All 312 passed, 0 failed, and the suite itself was imaginary.";

// The sealed gate only accepts 1-140 characters: fail loudly here
// instead of shipping an entry the gate would refuse.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line must be 1-140 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
