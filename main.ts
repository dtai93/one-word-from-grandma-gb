// Write one grandma-worthy reaction to AI.
import { mkdirSync, writeFileSync } from "node:fs";

const text = "Hunnybot!";

if ([...text].length < 1 || [...text].length > 30 || !text.trim()) {
  throw new Error("Entry must contain 1-30 non-blank characters");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, text, "utf8");
