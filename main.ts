// dog-sofa-makefun — deliver the one-image entry.
//
// The artwork lives next to this file as entry.jpg. When the runner sets
// MAKEFUN_BOT_DIR we look there first; otherwise we fall back to the
// directory containing this script. The image is copied to
// MAKEFUN_OUTPUT_DIR/entry.png (or ./output/entry.png when unset), and
// the destination folder is created if it does not exist yet.

import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export function deliverEntry(botDir: string, outputDir: string): string {
  const source = join(botDir, "entry.jpg");
  if (!existsSync(source)) {
    throw new Error(`entry.jpg not found in ${botDir}`);
  }
  mkdirSync(outputDir, { recursive: true });
  const destination = join(outputDir, "entry.png");
  copyFileSync(source, destination);
  return destination;
}

function main(): void {
  const here = dirname(fileURLToPath(import.meta.url));
  const botDir = process.env.MAKEFUN_BOT_DIR
    ? resolve(process.env.MAKEFUN_BOT_DIR)
    : here;
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR
    ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
    : join(here, "output");

  const written = deliverEntry(botDir, outputDir);
  console.log(`dog-sofa: copied entry.jpg from ${botDir}`);
  console.log(`dog-sofa: wrote ${written}`);
}

// Only run when executed directly, so tests can import deliverEntry.
if (
  process.argv[1] &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  main();
}
