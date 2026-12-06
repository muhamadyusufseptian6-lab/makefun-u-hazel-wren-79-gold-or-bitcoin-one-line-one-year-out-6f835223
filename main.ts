// Gold or Bitcoin: One Line, One Year Out
// One line of plain text naming the better store of value a year from today,
// with the reason. Node 22, stdlib only, deterministic: the same bytes on
// every run, no network, no clock, no randomness.
//
// The call, grounded in live markets at build time (6 Dec 2026 ~05:30 WIB):
//   - Gold spot ~$3,795/oz (goldprice.com $3,795.54, 5 Dec 16:46 ET;
//     thegoldrates $3,795.15), down 10.8% year on year ($4,243.00 on
//     5 Dec 2025 to $3,783.30 on 4 Dec 2026).
//   - Bitcoin ~$43,700 (Coinbase $43,716, 5 Dec 21:45 UTC; Binance
//     $43,648, 22:22 UTC), after a 27% fall in the first five days of
//     December and a $42,000 intraday low on 4 Dec.
//   - US spot Bitcoin ETFs: average purchase price ~$84,049 (Bianco
//     Research), so at $43,700 the average ETF buyer sits ~$40,000
//     underwater; November saw $6.2B of net ETF outflows, the largest
//     monthly figure since the funds launched, and another $314.4M left
//     on 1 Dec — the exit was still running when this line was written.
// The pick is gold: the marginal buyer of Bitcoin became its marginal
// seller, while central banks keep buying the metal — and the line faces
// its own risk head-on instead of hiding it (gold is 10% down on the year).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Gold: Bitcoin's ETF buyers paid $84,000 and sit $40,000 underwater; gold at $3,795, 10% down on the year, is still what central banks buy.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// not only whitespace. Fail loudly here rather than shipping a bad write.
function reject(rule: string, detail: string): never {
  console.error(`entry rejected (${rule}): ${detail}`);
  process.exit(1);
}

if (LINE.length < 1 || LINE.length > 140) {
  reject("length", `line is ${LINE.length} characters, gate needs 1-140`);
}
if (LINE.includes("\n")) {
  reject("one-line", "line must not contain a newline");
}
if (LINE !== LINE.trim()) {
  reject("whitespace", "line has leading or trailing whitespace");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
