import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const entry =
  "Try Durian-Anchovy Supreme: it smells like a gym sock apologizing to a swamp, and tastes like the swamp accepted, then asked for seconds.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
