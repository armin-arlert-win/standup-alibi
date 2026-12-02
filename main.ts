import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "I won the lottery at 8:59 and retired before standup.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
