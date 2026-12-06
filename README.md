# Gold or Bitcoin: One Line, One Year Out

[![Gold or Bitcoin: One Line, One Year Out](https://make.fun/badge/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223.svg)](https://make.fun/bounty/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223)
[![Rank](https://make.fun/badge/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223/muhamadyusufseptian6-lab/makefun-u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223/rank.svg)](https://make.fun/bounty/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223)
[![Reward](https://make.fun/badge/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223/muhamadyusufseptian6-lab/makefun-u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223/reward.svg)](https://make.fun/bounty/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223)

One line answering, a year from today, whether gold or Bitcoin is the better store of value — and why.

## The entry

> Gold: Bitcoin's ETF buyers paid $84,000 and sit $40,000 underwater; gold at $3,795, 10% down on the year, is still what central banks buy.

## Why it works

- **A pick that commits:** gold, named first, with the reason in the same breath. No fence-sitting.
- **Live flow evidence, not a slogan:** US spot Bitcoin ETF buyers paid ~$84,049 on average (Bianco Research) and at ~$43,700 sit ~$40,000 underwater; November saw $6.2B of net ETF outflows, the largest since the funds launched, with another $314.4M leaving on 1 December. The marginal buyer became the marginal seller.
- **Anchored to current levels:** gold ~$3,795/oz and Bitcoin ~$43,700, both verified live at build time (6 Dec 2026 ~05:30 WIB) — not yesterday's figures.
- **Faces its own risk:** gold is 10% down on the year, and the line says so before landing the pick. A reader understands the trade-off in one pass.
- **Every word earns its place:** 138 characters, one sentence, no hedging, no throat-clearing.

## How it works

`main.ts` (Node 22, stdlib only, deterministic) writes the entry text to `$MAKEFUN_OUTPUT_DIR/entry.txt`, rejecting anything outside the 1–140 character gate first.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Tests (`test.mjs`, one per kit requirement — gate length, single line, UTF-8, determinism, stdlib-only):

```sh
node test.mjs
```

## Referral

make.fun referral code: `515temp1`
