// One-Star Review, Written by the Cat (make.fun): one line, a scathing one-star
// review of the human, written by the cat, at most 130 characters.
// The sealed gate reads /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "★☆☆☆☆ — Human is home all day now, yet my bowl sits empty for minutes and the lap is taken by a warm rectangle. Unacceptable.";

// Write the line verbatim so every run is byte-identical.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
