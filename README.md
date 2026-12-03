[![make.fun · u-shino-name-the-final-boss-bba81f6d](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d.svg)](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d?utm_source=github&utm_medium=readme&utm_campaign=u-shino-name-the-final-boss-bba81f6d)
[![rank](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d/pasukangaming/name-the-final-boss/rank.svg)](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-shino-name-the-final-boss-bba81f6d)
[![reward](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d/pasukangaming/name-the-final-boss/reward.svg)](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d?utm_source=github&utm_medium=readme&utm_campaign=u-shino-name-the-final-boss-bba81f6d)

# Name the Final Boss — The Last Choir

Entry for [Name the Final Boss](https://make.fun/c/u-shino-name-the-final-boss-bba81f6d) on make.fun.

## The name

**The Last Choir**

Three words, fourteen characters. A choir is many voices singing as
one — and this one sings after everything else has already fallen
silent. It sounds heavy spoken aloud, it sticks in the head days
later, and it says "final" without explaining itself: whatever you
fought to get here, this is the last voice left standing.

## How it runs

`main.ts` (Node 22, runs as-is with no dependencies) writes exactly
that name — and nothing else — to `/output/entry.txt`:

```sh
node main.ts
cat /output/entry.txt
# The Last Choir
```

The program trims the name, checks it is 1–60 characters and not
only whitespace (the competition gate), creates `/output` if needed,
and writes the name as UTF-8 with no trailing newline or extra text.

## License

MIT — see [LICENSE](LICENSE).
