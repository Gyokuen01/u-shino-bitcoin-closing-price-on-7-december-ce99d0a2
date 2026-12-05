// Bitcoin Closing Price on 7 December — make.fun entry
// u-shino-bitcoin-closing-price-on-7-december-ce99d0a2
//
// Deterministic program: prints one short text holding exactly two things:
// (1) one exact Bitcoin price in USD for the Binance BTC/USDT daily close
//     on 7 December 2026, and (2) one sentence of concrete reasoning naming
//     the level, catalyst, flow and pattern behind that number.
// The program writes that text to /output/entry.txt (or $OUTPUT_PATH).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const TEXT =
  "Bitcoin closes 7 December at $44,250. The $42,000 wick flushed $6B of longs, record Coinbase bids are absorbing the dip, but sellers defend $48,887-$50,000 into the 9 December Fed decision, so the bounce stalls just under $45,000.";

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, TEXT, "utf8");
console.log(TEXT);
