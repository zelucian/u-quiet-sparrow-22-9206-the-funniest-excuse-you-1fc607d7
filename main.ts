// Joke construction: a hyper-specific morning routine performed perfectly
// in a dream, then the legal term "double jeopardy" reframes waking up and
// having to do it all again as an unfair second punishment for the same act.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I dreamed I got up, showered, and commuted—waking up again felt like double jeopardy.";

function selfCheck(line: string): void {
  if (line.length < 1 || line.length > 120) {
    throw new Error(`Line must be 1-120 characters, got ${line.length}.`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Line must be a single line.");
  }
  if (line !== line.trim()) {
    throw new Error("Line must not have leading or trailing whitespace.");
  }
}

selfCheck(LINE);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${LINE}\n`, "utf8");

console.log(LINE);
console.log(`${LINE.length} characters (limit 120)`);
