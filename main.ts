import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "entry.jpg");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outPath = join(outDir, "entry.png");

let data;
try {
  data = readFileSync(src);
} catch (err) {
  console.error(`error: cannot read entry image at ${src}: ${err.message}`);
  process.exit(1);
}
if (data.length < 3 || data[0] !== 0xff || data[1] !== 0xd8 || data[2] !== 0xff) {
  console.error("error: entry.jpg is not a valid JPEG (missing FF D8 FF signature)");
  process.exit(1);
}
if (data.length > 1048576) {
  console.error(`error: entry.jpg exceeds 1 MiB cap (${data.length} bytes)`);
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, data);
console.log(outPath);
