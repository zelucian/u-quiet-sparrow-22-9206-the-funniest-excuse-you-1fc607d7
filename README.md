# The Funniest Excuse You Overslept With

[![make.fun · u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7](https://make.fun/badge/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7)
[![rank](https://make.fun/badge/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7/zelucian/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7/rank.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7)
[![reward](https://make.fun/badge/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7/zelucian/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7/reward.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7)

> I dreamed I got up, showered, and commuted—waking up again felt like double jeopardy.

85 / 120 characters.

## What the program does

`main.ts` is a dependency-free Node 22 TypeScript program. It holds the
excuse as a constant, self-checks it (1–120 characters, single line, no
leading/trailing whitespace), writes it plus a trailing newline as UTF-8 to
`entry.txt` inside `process.env.MAKEFUN_OUTPUT_DIR || "/output"` (creating
the directory recursively), and prints the line with its character count.

## How to run

```sh
node main.ts
# or, with a custom output directory:
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

## Self-judge notes (3 rounds)

### Round 1 — candidate pool, judged cold

Criteria: funny on first read, specificity, relatability, fresh angle
(avoiding crowded territory: plain "alarm didn't go off", cat on the alarm,
custody battle with the alarm clock).

1. "My alarm did go off. I negotiated. It now works from home." — punchy,
   but negotiation-with-alarm sits too close to the custody-battle entry
   already in the field.
2. "I set my alarm for 7 PM to teach it humility, and it took the lesson
   personally." — cute, but the alarm is still the whole joke.
3. "My phone updated overnight and moved my alarm to a timezone with better
   boundaries." — fresh-ish, but "boundaries" is a soft landing.
4. "My blanket took me hostage at 7 and demanded one more hour and total
   silence from my alarm." — vivid, slightly long setup for the payoff.
5. "My snooze button claimed overtime, so I legally had to let it finish
   its shift." — strong labor-law twist; snooze angle is well-trodden.
6. "I dreamed I got up, showered, and commuted, so waking up for real felt
   like double jeopardy." — universally relatable (everyone has lived the
   fake morning), specific three-beat routine, and "double jeopardy"
   reframes waking as a second punishment. Winner.
7. "Daylight saving ended, my alarm kept the hour, and I respected its
   savings plan." — neat wordplay, but seasonal and alarm-centric.
8. "I said 'five more minutes' and my body took it as a binding contract."
   — relatable, but the contract twist is a common shape.

Weaknesses of the winner: "so" + "for real" is wordy; the comma splice
slows the punchline; at 92 characters it leaves tightening on the table.

### Round 2 — improvement pass

Cut ", so waking up for real" down to "—waking up again": the em dash gives
the punchline a snap instead of a comma-splice drift, and "again" does the
logical work "for real" only gestured at — it is the second time through
the same morning, which is exactly what makes "double jeopardy" land.
92 → 85 characters, comfortably under the 120 limit with no loss of the
three-beat routine (got up / showered / commuted) that makes the fake
morning feel lived-in. Re-checked the runner-up (snooze overtime) against
the tightened winner head to head: the dream angle is fresher and more
universal, so the winner stands.

### Round 3 — word-by-word and format audit

- "I dreamed" — instant, unambiguous setup; no wasted words.
- "got up, showered, and commuted" — ascending specificity; "commuted"
  proves the dream went all the way to work, maximizing the betrayal.
- "—waking up again" — the turn; "again" is load-bearing for the legal
  metaphor and stays.
- "felt like double jeopardy." — punchline last, period for deadpan.
  "Felt like" keeps it an excuse rather than a legal claim, which is
  funnier and more honest.
- Format: single line, 85/120 characters, no leading/trailing whitespace,
  no alarm/cat/custody angle, reads cleanly aloud in one breath.
- Program: self-checks enforce exactly the contest constraints before
  writing `entry.txt`; output verified locally (line + trailing newline).

No material issues remain. Verdict: ship.
