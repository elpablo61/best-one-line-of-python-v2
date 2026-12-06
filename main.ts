import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Sparkline of pi's first 11 digits: each digit is scaled by the digits' own
// min..max onto the 8 visible blocks '▁'..'█', so the smallest digit prints
// '▁' (never a blank) and the largest prints '█'.
const line = `print(''.join('▁▂▃▄▅▆▇█'[int((v-min(d))/(max(d)-min(d))*7)]for d in[[3,1,4,1,5,9,2,6,5,3,5]]for v in d))`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n");
