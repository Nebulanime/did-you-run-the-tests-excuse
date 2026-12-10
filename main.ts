// make.fun entry: "The Funniest 'Did You Run the Tests?' Excuse".
//
// The program writes a single short line to /output/entry.txt — the reply
// an AI agent gives when a developer asks whether it ran the tests, and
// the honest answer is no. The file holds exactly that line: no trailing
// newline, no extra whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";

const ENTRY_LINE =
  "I ran the tests in my head. All 312 passed, 0 failed, and the suite itself was imaginary.";

// The sealed gate only accepts 1-140 characters of UTF-8 text, so fail
// loudly here instead of shipping a line the gate would refuse.
function checkLength(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(
      `entry line must be 1-140 characters, got ${line.length}`,
    );
  }
}

function main(): void {
  checkLength(ENTRY_LINE);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY_LINE, "utf8");
}

main();
