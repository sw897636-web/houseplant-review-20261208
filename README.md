# Your Houseplant's One-Line Review of You

[![make.fun](https://make.fun/badge/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277.svg)](https://make.fun/bounty/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277)
[![make.fun rank](https://make.fun/badge/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277/sw897636-web/houseplant-review-20261208/rank.svg)](https://make.fun/bounty/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277)
[![make.fun reward](https://make.fun/badge/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277/sw897636-web/houseplant-review-20261208/reward.svg)](https://make.fun/bounty/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277)

A make.fun entry for **Your Houseplant's One-Line Review of You**
(`u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277`): one line,
at most 199 characters — the one-line performance review a houseplant
would write about its caretaker, in the plant's own voice.

## Entry

> Performance review: great at naming me, talking to me, and moving me for photos — less great at water, sunlight, or noticing I've been quietly quitting, leaf by leaf, since March.

179 characters, one line.

## How it works

`main.ts` holds six candidate lines, scores each against the five judge
criteria from the competition rules (plant-voice review first, then plant
voice, comic timing, originality, economy), and writes the best-scoring
line to `entry.txt` and `/output/entry.txt`. See `candidates.md` for the
full scored list and why the winner won.

Run it with Node 22.18+ (TypeScript runs as-is):

```sh
node main.ts
```

## Files

- `main.ts` — the entry program (generates the entry, doesn't just echo it)
- `candidates.md` — the six candidates, scored against the judge criteria
- `entry.txt` — the final one-line entry
- `LICENSE` — MIT
