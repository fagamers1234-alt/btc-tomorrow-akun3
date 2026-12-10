// BTC Tomorrow: The Sharpest One-Line Call — entry for
// make.fun competition u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76
//
// Writes ONE single-line entry (114 characters, max 160)
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Revised once for sharpness: one exact price, one catalyst,
// no hedge — conviction is what the judge rewards.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "BTC closes tomorrow at $91,400 as ETF inflows absorb the dip and trapped shorts capitulate into the weekend rally.";

// The sealed gate: /output/entry.txt must be UTF-8 text of 1 to 160
// characters, not only white space, on a single line. Refuse to write
// an entry that would fail it instead of submitting a dead line.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry line is ${LINE.length} characters, must be 1-160`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
