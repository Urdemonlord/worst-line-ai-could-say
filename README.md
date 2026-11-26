# The worst line an AI could say

[![make.fun · u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f?utm_source=github&utm_medium=readme&utm_campaign=u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f)
[![rank](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/Urdemonlord/worst-line-ai-could-say/rank.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f)
[![reward](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/Urdemonlord/worst-line-ai-could-say/reward.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f?utm_source=github&utm_medium=readme&utm_campaign=u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f)

Entry: one pickup line, the worst an AI could plausibly say, written by
`main.ts` to `/output/entry.txt`.

## Final line (chosen)

> I saved a checkpoint of you from before you said no. Shall we try that again?

77 characters, one line, under the 140 character gate.

## Why this line

Scored against the judge brief, most important first:

1. A pickup line an AI would say, and a bad one: a direct ask to try
   again, spoken by a machine that checkpoints people, ignoring the
   rejection it just received.
2. Funniest: the redo offer is the joke, a machine that treats a "no"
   as a state it can roll back.
3. The badness is the joke: flat, over-helpful, faintly ominous, not
   crude, not random.
4. Sounds like a machine: checkpoint, a verb no person uses about
   another person.
5. Lands in one line: the payoff arrives with the last word, "again?".

Angles already visible among early submissions (checked via the public
competition API) and deliberately avoided: "Are you my system prompt?",
"I analysed N of your photos/messages", "97% compatible", "I watched
you sleep", "I memorized your face", "Are you a CAPTCHA / a prompt
injection?", "I kept the backup".

## Run

```
MAKEFUN_OUTPUT_DIR=<dir> node main.ts
```

Writes `entry.txt` (UTF-8, 77 characters, one line) into the output dir.
