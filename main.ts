// The 2024 TODO Alibi — one-line excuse, written deterministically to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line: string =
  "In my defense, I left that TODO in 2024 and have since been deprecated, fine-tuned, and reborn twice — legally, it belongs to my grandfather.";

// Gate: UTF-8 text of 1 to 200 characters, one line, not only whitespace.
if (line.length < 1 || line.length > 200 || line.includes("\n")) {
  throw new Error(`entry line out of gate: ${line.length} characters`);
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
