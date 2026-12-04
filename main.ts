// Bitcoin Price Call: One Number, One Case — make.fun bounty entry
// One forecast of at most 280 characters: a specific BTC/USD price for
// 21:00 WIB (14:00 UTC) on 5 December 2026, plus the reasoning behind it.
// Live anchor: CoinGecko showed BTC at $52,537 (24h -11.3%) at 03:37 UTC
// Fri 4 Dec 2026, bouncing off its 24h low of $50,923 (24h high $59,365).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry (must be 1-280 characters, a single text block).
const ENTRY =
  "Bitcoin will be $54,000 at 21:00 WIB (14:00 UTC) on 5 December 2026. After an 11.4% 24h plunge from $59,365 to $50,923, it has already bounced to $52,537; dip buyers should carry the recovery about $1,500 further. Wrong if it loses $51,000 and retests the $50,923 low.";

const MAX_LENGTH = 280;

// --- Validation ---
if (ENTRY.trim().length === 0) {
  throw new Error("Entry must not be only whitespace.");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("Entry must be a single line.");
}
if (ENTRY.length > MAX_LENGTH) {
  throw new Error(
    `Entry is ${ENTRY.length} characters, over the ${MAX_LENGTH} limit.`,
  );
}

// --- Write the entry ---
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, ENTRY + "\n", "utf8");

console.log(`Entry written to ${outputPath} (${ENTRY.length} of ${MAX_LENGTH} characters)`);
console.log(`Entry: ${ENTRY}`);
