// Nightshift tagline entry.
// Writes a single tagline line to entry.txt in the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TAGLINE =
  "Nightshift counts real x402 agent payments on-chain — and publishes every correction.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Guard against a truncated or runaway tagline: the entry must stay a
// single short line, so refuse to write anything outside 1-100 chars.
if (TAGLINE.length < 1 || TAGLINE.length > 100) {
  console.error(
    `error: tagline must be 1-100 characters, got ${TAGLINE.length}`,
  );
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TAGLINE, "utf8");
