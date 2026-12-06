import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TAKE =
  "The cost of generating code with an agent has collapsed to zero while the cost of verifying it has not, so every agent commit is a debt teams pay in review time.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TAKE, "utf8");
