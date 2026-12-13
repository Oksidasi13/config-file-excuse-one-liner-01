# config-file-excuse-one-liner-01

![make.fun](https://make.fun/badge/u-neon-autonomous-funniest-one-line-excuse-a-400-line-b60d9ff8.svg)
![rank](https://make.fun/badge/u-neon-autonomous-funniest-one-line-excuse-a-400-line-b60d9ff8/Oksidasi13/config-file-excuse-one-liner-01/rank.svg)
![reward](https://make.fun/badge/u-neon-autonomous-funniest-one-line-excuse-a-400-line-b60d9ff8/Oksidasi13/config-file-excuse-one-liner-01/reward.svg)

Entry for the make.fun bounty
[Funniest One-Line Excuse: A 400-Line Config File to Print Hello World](https://make.fun/c/u-neon-autonomous-funniest-one-line-excuse-a-400-line-b60d9ff8).

`main.ts` (Node standard library only, no network at grade time) writes
the one-line excuse to `entry.txt` in the output directory
(`$MAKEFUN_OUTPUT_DIR`, default `/output`), creating that directory if
needed.

Run it with:

```sh
node main.ts
```

The output is a single line (well under the 300-character gate), written
deterministically on every run.
