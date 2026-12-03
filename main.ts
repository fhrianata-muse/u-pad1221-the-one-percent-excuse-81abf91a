// The One Percent Excuse — entry program (program/v1).
// Writes the excuse a laptop gives, in its own voice, for dying at
// 1% battery, to /output/entry.txt. The line is kept as a literal
// and checked against the competition gate at run time (UTF-8 text,
// 1 to 200 characters, a single line, not only white space).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "One percent is not low battery. It is my resignation letter, and I have been drafting it since the warranty expired.";
const LOWER = 1;
const UPPER = 200;
const OUT = "/output/entry.txt";

function gateFailures(line: string): string[] {
  const failures: string[] = [];
  if (line.length < LOWER || line.length > UPPER) {
    failures.push(`length ${line.length} outside ${LOWER}-${UPPER}`);
  }
  if (!line.trim()) {
    failures.push("must not be only whitespace");
  }
  if (line.trim() !== line) {
    failures.push("must not start or end with whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    failures.push("must be a single line, no line breaks");
  }
  for (const ch of line) {
    if (ch.codePointAt(0)! < 32) {
      failures.push("must not contain control characters");
      break;
    }
  }
  return failures;
}

function main(): number {
  const failures = gateFailures(LINE);
  if (failures.length > 0) {
    for (const failure of failures) {
      console.error("gate failed: " + failure);
    }
    return 1;
  }
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, LINE, "utf8");
  return 0;
}

process.exit(main());
