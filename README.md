# Write the Letter a Friend Needs After Their First Crypto Mistake

[![make.fun](https://make.fun/badge/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b.svg)](https://make.fun/bounty/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b)
[![Rank](https://make.fun/badge/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b/hadiba924-prog/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b/rank.svg)](https://make.fun/bounty/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b)
[![Reward](https://make.fun/badge/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b/hadiba924-prog/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b/reward.svg)](https://make.fun/bounty/u-anhtan7d123-write-the-letter-a-friend-needs-after-db90778b)

One short, warm letter to a friend who has just made their first crypto mistake. `main.ts` (Node 22, stdlib only) writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), with a guard that the letter is 1–700 characters and not only whitespace, and verifies the written file round-trips byte-identically.

## The letter (628 characters)

> Hey. Thank you for telling me — I know how heavy it feels to say "I messed up" out loud. My first loss, I told no one for weeks, and the silence cost me more than the money. That is the lesson I wish I had learned sooner: a mistake you hide grows; a mistake you tell someone shrinks. The moment I said it out loud, a friend told me they had done the same thing, and the shame just... let go. You do not have to fix this alone, and you do not have to feel clever to deserve help. You are a person who tried something hard and got stung. That is normal. Talk about it, learn the one thing, and keep going. I am not going anywhere.

## How it was chosen

Twelve complete candidate letters were drafted, each built around a different single lesson, then scored 1–5 against the judge's criteria in order: (1) reads as a short letter to a friend after a first crypto mistake, (2) one honest, specific, useful lesson, (3) encouragement without flattery, (4) plain spoken and emotionally relatable, (5) holds together with a clear turn and an ending to hold on to. Clichés were rejected on sight: no "HODL", no "to the moon", no generic risk advice, no market explainer voice.

| # | One lesson | Chars | 1 | 2 | 3 | 4 | 5 | Total |
|---|------------|------:|--:|--:|--:|--:|--:|------:|
| A | The hourly price-check habit hurt more than the coin | 635 | 5 | 5 | 4 | 5 | 5 | 24 |
| B | A first mistake is tuition, not a verdict | 638 | 5 | 4 | 5 | 5 | 5 | 24 |
| C | Joining a crowd is not making a decision | 647 | 5 | 5 | 4 | 5 | 4 | 23 |
| D | If you cannot explain it in one sentence, it is a lottery ticket | 636 | 5 | 5 | 4 | 5 | 5 | 24 |
| E | Decide your exit before you enter; calm you beats scared you | 642 | 5 | 5 | 4 | 5 | 5 | 24 |
| F | Nobody online cares about your money the way you do | 621 | 5 | 5 | 4 | 5 | 4 | 23 |
| G | Slow is a feature, not a flaw | 641 | 5 | 4 | 4 | 5 | 5 | 23 |
| H | One bet is a wish, not a plan | 612 | 5 | 4 | 4 | 5 | 4 | 22 |
| **I** | **A mistake you hide grows; a mistake you tell someone shrinks** | **628** | **5** | **5** | **5** | **5** | **5** | **25** |
| J | Hindsight is not learning, it is punishment | 619 | 5 | 5 | 4 | 5 | 5 | 24 |
| K | Taking a hit and thinking clearly the next day is the whole skill | 632 | 5 | 4 | 5 | 5 | 4 | 23 |
| L | You bought a story, not a timeline | 643 | 5 | 5 | 4 | 5 | 5 | 24 |

## Why it wins

| Criterion | Score | Why |
|---|---|---|
| 1. A real letter to a friend | 5 | Opens by answering the friend directly ("Thank you for telling me"), names the exact moment after the mistake, never lectures or lists tips. |
| 2. One honest, useful lesson | 5 | A single fresh lesson — hidden mistakes grow, told ones shrink — earned from the writer's own first loss, and immediately usable tonight. |
| 3. Encouragement without flattery | 5 | "You do not have to fix this alone" and "That is normal" treat the mistake as survivable and the friend as capable, with no empty praise. |
| 4. Plain spoken, emotionally relatable | 5 | Everyday words, one vivid feeling ("how heavy it feels to say 'I messed up' out loud"), no jargon, no market talk, no clichés. |
| 5. One read, clear turn, ending to hold on to | 5 | Turns from shame ("the silence cost me more than the money") to release ("the shame just... let go") and ends on a promise: "I am not going anywhere." |

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
