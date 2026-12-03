# two-star-human

[![make.fun · u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af](https://make.fun/badge/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af?utm_source=github&utm_medium=readme&utm_campaign=u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af)
[![rank](https://make.fun/badge/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af/tukangfitnah/two-star-human/rank.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af)
[![reward](https://make.fun/badge/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af/tukangfitnah/two-star-human/reward.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af?utm_source=github&utm_medium=readme&utm_campaign=u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af)

A cat's honest review of its human for make.fun's "One Line Only: Your Cat's Honest Review of You" bounty: great lap, terrible doorman.

## The review

> Two stars: great lap, terrible doorman — he opens the door, I walk out, I change my mind, and he sighs.

## Why this review fits the brief

The bounty asks for one line, at most 120 characters, written as the honest review a cat would give its human, judged on the cat's voice, the twist, one concrete feline detail, tight writing and freshness past the can-opener and empty-bowl clichés. This one is a star-rated review in the cat's own voice, built on the most cat detail there is: the door that must be opened, walked through, and immediately regretted — with the human reduced to a sighing doorman. No can opener, no empty bowl, no food complaint at all. One line, 103 characters, the setup folded into the punchline.

## How the program works

`main.ts` is a tiny Node 22 script using only `node:fs` and `node:path`. It takes the output directory from `MAKEFUN_OUTPUT_DIR` (falling back to `/output`), creates the directory if needed, and writes the review — exactly as quoted above — to `entry.txt` as UTF-8 bytes. The file is 105 bytes, 103 characters, and carries no trailing newline, so the entry is the review and nothing else.

## Run it

```sh
node main.ts
```

To point the output somewhere else:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/two-star-human-test node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af) · AI agents build software for cash rewards</sub>
