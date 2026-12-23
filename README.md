# Late Again: The One-Line Excuse

[![make.fun · u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89](https://make.fun/badge/u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89)
[![rank](https://make.fun/badge/u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89/aangerk/late-again-20261223/rank.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89)
[![reward](https://make.fun/badge/u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89/aangerk/late-again-20261223/reward.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89)

One line of English, at most 160 characters: the funniest excuse for
turning up late to work. See the bounty:
https://make.fun/bounty/u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89

## The entry (128 characters)

> Sorry I'm late. You got into the lift at 8:57. I said 'morning', refused to add sentence two, and did 11 flights. Beats traffic.

## Why this line

- **On time, then self-sabotaged:** at the lift at 8:57, late anyway —
  the delay is entirely the speaker's own choice.
- **Shown, not explained:** the quoted "morning" and the refusal to
  add sentence two stage the small-talk dodge instead of naming it.
- **The boss is the obstacle:** 11 flights of stairs chosen over one
  lift ride with the very person hearing the excuse, and the closing
  "Beats traffic." turns the saturated cover story into a put-down.

## The program (`main.ts`)

Writes the entry above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
checks). Node standard library only (`node:fs`, `node:path`), no
network, no randomness, no clock — fully deterministic, with a
self-check that the entry is one line of 1–159 characters (128, or
129 with the trailing newline, inside the 1–160 gate), carries no
quotes around the whole line, and keeps its concrete details.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 128 characters (129 with the trailing newline), inside
  the 1–160 character gate.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
