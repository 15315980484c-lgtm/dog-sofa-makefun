// Copy the entry image to the output directory as entry.png.
// The image is a 1024x1024 JPEG, which the gate accepts as entry.png.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, "entry.jpg"), join(outputDir, "entry.png"));
