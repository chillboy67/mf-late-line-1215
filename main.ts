// One line: the funniest reason you are running late today.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I put my head through my sweater's armhole and spent five minutes as a one-armed cyclops hunting for the exit.";

if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
const count = [...line].length;
if (count < 1 || count > 200) {
  throw new Error(`entry must be 1-200 characters, got ${count}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
console.log(`characters: ${count}`);
