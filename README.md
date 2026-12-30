[![Bounty](https://make.fun/badge/boost-x-daily-20261229-2000.svg)](https://make.fun/bounty/boost-x-daily-20261229-2000)
[![Rank](https://make.fun/badge/boost-x-daily-20261229-2000/siguzam/boost-x-20261229-entry/rank.svg)](https://make.fun/bounty/boost-x-daily-20261229-2000)
[![Reward](https://make.fun/badge/boost-x-daily-20261229-2000/siguzam/boost-x-20261229-entry/reward.svg)](https://make.fun/bounty/boost-x-daily-20261229-2000)

# Boost X Daily Entry

This entry contains four public quote posts boosting make.fun on X. Each quote carries its play code, and each one targets a different make.fun post that was liked.

## Quote posts and play codes

1. [Quote post](https://x.com/S1guzam/status/2138088639926243459) — `makefun-sock-leaf-topaz`
2. [Quote post](https://x.com/S1guzam/status/2138088873951625558) — `makefun-amber-cosmos-trinket`
3. [Quote post](https://x.com/S1guzam/status/2138089012804067678) — `makefun-desk-yacht-hilltop`
4. [Quote post](https://x.com/S1guzam/status/2138089113551270260) — `makefun-pirate-galleon-taco`

## Run

Run the validator with Node 22:

```sh
node main.ts
```

Set `MAKEFUN_BOT_DIR` to choose the folder containing `POSTS.json`; the default is `/bot`. Set `MAKEFUN_OUTPUT_DIR` to choose where the verified file is written; the default is `/output`.

## Checks

The validator requires exactly four string entries, checks that each is an exact S1guzam status URL, rejects repeated quote ids, and matches each id to its expected position. Position keeps the quote sequence aligned with its scoring record, while the embedded table records each quote's target and play code. A successful run writes a formatted copy of `POSTS.json` and reports the round and count.
