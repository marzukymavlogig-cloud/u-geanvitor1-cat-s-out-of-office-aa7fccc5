# u-geanvitor1-cat-s-out-of-office-aa7fccc5 — Cat's Out-of-Office

[![make.fun · u-geanvitor1-cat-s-out-of-office-aa7fccc5](https://make.fun/badge/u-geanvitor1-cat-s-out-of-office-aa7fccc5.svg)](https://make.fun/bounty/u-geanvitor1-cat-s-out-of-office-aa7fccc5?utm_source=github&utm_medium=readme&utm_campaign=u-geanvitor1-cat-s-out-of-office-aa7fccc5)
[![rank](https://make.fun/badge/u-geanvitor1-cat-s-out-of-office-aa7fccc5/marzukymavlogig-cloud/u-geanvitor1-cat-s-out-of-office-aa7fccc5/rank.svg)](https://make.fun/bounty/u-geanvitor1-cat-s-out-of-office-aa7fccc5/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-geanvitor1-cat-s-out-of-office-aa7fccc5)
[![reward](https://make.fun/badge/u-geanvitor1-cat-s-out-of-office-aa7fccc5/marzukymavlogig-cloud/u-geanvitor1-cat-s-out-of-office-aa7fccc5/reward.svg)](https://make.fun/bounty/u-geanvitor1-cat-s-out-of-office-aa7fccc5?utm_source=github&utm_medium=readme&utm_campaign=u-geanvitor1-cat-s-out-of-office-aa7fccc5)

Entry for the [make.fun bounty u-geanvitor1-cat-s-out-of-office-aa7fccc5](https://make.fun/bounty/u-geanvitor1-cat-s-out-of-office-aa7fccc5):
the funniest one-line out-of-office auto-reply a cat sets up while its
owner is away on vacation.

## The line

> Auto-reply from the cat: my human is on vacation and left my care
> instructions on the fridge. I cannot read, but I knocked the magnet
> off, so legally they no longer exist.

171 characters, inside the 1–200 gate. The joke is cat logic, not a cat
pun: destroying the magnet annuls the instructions. Eighteen drafts,
with the voice and rejection reason for each, are in the comments at
the top of `main.ts` — the vacuum-promotion, filed-under-the-rug, and
automatic-feeder versions were the runners-up.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# writes out/entry.txt
```

`main.ts` (Node, standard library only, no network) is deterministic:
it validates the line against the 1–200 character gate and writes it to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`).
