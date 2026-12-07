import * as fs from "node:fs";
import * as path from "node:path";

// Hot take: code you cannot explain is not delegated work but abandoned
// work. The sting is that "delegation" without understanding is abdication,
// and it names the concrete habit — shipping lines you cannot explain —
// rather than a vague mood about AI agents.
const ENTRY: string =
  "If you cannot explain every line your coding agent wrote, you did not delegate the work, you abandoned it.";

if (ENTRY.length < 1 || ENTRY.length > 199) {
  throw new Error(`ENTRY must be 1-199 characters, got ${ENTRY.length}`);
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("ENTRY must not have leading or trailing whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("ENTRY must be a single line");
}

const outputDir: string =
  process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outputDir, { recursive: true });
const outputPath: string = path.join(outputDir, "entry.txt");
fs.writeFileSync(outputPath, ENTRY, "utf-8");
console.log(`Wrote ${ENTRY.length} characters to ${outputPath}`);
