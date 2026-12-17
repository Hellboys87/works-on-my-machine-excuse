import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The confession is the whole entry: the lawyer gag explains, in one
// breath, why the README contains nothing but the classic excuse.
// "Redacted ... down to" lands the missing documentation as a visual
// joke, and "only line I can legally publish" implies the full story
// is far worse than a missing setup guide.
const excuse =
  "My lawyer read the full explanation, went very quiet, and redacted the README down to the only line I can legally publish: it works on my machine.";

function resolveOutputDir(): string {
  // Prefer the grader-provided directory; fall back to /output for
  // local runs. Trim first so a whitespace-only value (or stray
  // padding around a real path) never creates a bogus directory.
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  return fromEnv ? fromEnv : "/output";
}

function main(): void {
  if (excuse.length < 1 || excuse.length > 280) {
    throw new Error(
      `Excuse must be 1-280 characters for entry.txt, got ${excuse.length}; shorten the line before submitting.`,
    );
  }
  if (excuse !== excuse.trim() || /[\r\n]/.test(excuse)) {
    throw new Error(
      "Excuse must be exactly one line with no leading/trailing whitespace; entry.txt gets its single trailing newline on write.",
    );
  }
  const outputDir = resolveOutputDir();
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, excuse + "\n", "utf8");
}

main();
