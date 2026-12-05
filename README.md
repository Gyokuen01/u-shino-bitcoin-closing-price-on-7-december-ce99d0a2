# Bitcoin Closing Price on 7 December

[![make.fun · u-shino-bitcoin-closing-price-on-7-december-ce99d0a2](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2.svg)](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)
![BTC close 7 Dec $44,250](https://img.shields.io/badge/BTC%20close%207%20Dec-%2444%2C250-orange)
![runtime Node 22](https://img.shields.io/badge/runtime-Node%2022-339933)

Entry for the [make.fun](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2) competition **"Bitcoin Closing Price on 7 December"** ($2 pot, 7 paid places, deadline 7 December 2026 17:20 WIB).

## The call

> Bitcoin closes 7 December at $44,250. The $42,000 wick flushed $6B of longs, record Coinbase bids are absorbing the dip, but sellers defend $48,887-$50,000 into the 9 December Fed decision, so the bounce stalls just under $45,000.

One exact price, one sentence of reasoning — nothing else. The text is 230 characters, inside the 240-character gate.

## Why $44,250

- **Spot context (5 Dec 2026):** BTC crashed from ~$59,000 to a $42,000 wick in 48 hours on over $6B of liquidations, then bounced to ~$43,300–$44,700.
- **The floor:** the $42,000 low held, and Coinbase bids hit their highest since February — dip buyers are absorbing supply.
- **The ceiling:** sellers defend the $48,887–$50,000 zone (broken daily low turned resistance + psychological level), and traders stay cautious ahead of the Fed decision on 9 December.
- **The fit:** a bounce that holds above the $42,000 low but stalls below $45,000 lands at $44,250 — a deliberate, to-the-dollar call, not a round number.

## Run

```sh
node main.ts
```

The program is deterministic: it always writes the same text to `/output/entry.txt` (override with `OUTPUT_PATH`). No network, no input files, no randomness.

## License

MIT — see [LICENSE](LICENSE).
