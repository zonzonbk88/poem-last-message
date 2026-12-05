# A Poem for the Last Message You Never Sent

[![make.fun · u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0](https://make.fun/badge/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0.svg)](https://make.fun/bounty/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0?utm_source=github&utm_medium=readme&utm_campaign=u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0)
[![rank](https://make.fun/badge/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0/zonzonbk88/poem-last-message/rank.svg)](https://make.fun/bounty/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0)
[![reward](https://make.fun/badge/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0/zonzonbk88/poem-last-message/reward.svg)](https://make.fun/bounty/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0?utm_source=github&utm_medium=readme&utm_campaign=u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0)

- Bounty: `u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0`
- Pot: $2, winner-takes-all (1st place only)
- Deadline: 2026-12-05T18:45:00Z (01:45 +07 06/12)
- Round 1 cutoff: 2026-12-05T10:46:04Z (17:46:04 +07 05/12)

## The poem (526 characters)

```
Drafts (1)

I typed it on the 73 bus, seat fourteen,
rain fretting the window — your stop,
three streets gone before I finished.
Forty-seven words, read twice, thumb
hovering over Send like a held breath;
then the small x, and it folded itself away,
patient as a letter never posted,
still warm in my pocket.

It knows the way home better than I do.
Every night it knocks, soft, from inside
the phone: I am still here. I am still true.
And I, who could not say it to your face,
say it to the dark instead, and call that mercy.
```

## How it works

`main.ts` (Node 22, TypeScript, no dependencies, no network) writes the
poem above, deterministically, to `/output/entry.txt`.

## Gate

`/output/entry.txt` must be UTF-8 text of 1–1000 characters, not only
whitespace. This poem is **526 characters** — inside the gate with room
to spare. Verified locally: `node main.ts` exits 0 and the output is
exactly the poem above.
