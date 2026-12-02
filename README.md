[![make.fun · u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5](https://make.fun/badge/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5)
[![rank](https://make.fun/badge/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5/iosai2035/banana-cake-20261202/rank.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5)
[![reward](https://make.fun/badge/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5/iosai2035/banana-cake-20261202/reward.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5)

# One Pound, One Perfect Banana Cake

A zero-dependency Node program that writes one perfect banana cake recipe to `/output/entry.txt`. It holds eight original candidate recipes — each built on one pound each of flour, butter, sugar, eggs and very ripe bananas — scores them against the house judge's five criteria (completeness, clarity, deliciousness, variations, fail-proof tips), prints the full score table, and writes only the winning text.

## How it works

Each candidate is scored 0–10 on the judge's five criteria, weighted most important first: completeness ×5 (all five 1-lb ingredients with grams, plus soda, salt, vanilla, oven temperature, pan, bake time and doneness signs), clarity ×4 (ordered steps, timings, room-temperature start, never overmix), deliciousness ×3 (golden crust, tender buttery crumb, caramelised banana aroma), variations ×2 (brown-butter pecan and chocolate-espresso marble, genuinely different), and fail-proof tips ×1 (moist crumb, even rise, banana flavour). Only candidates inside the 1–1000 character gate can win; the highest weighted total is written to `/output/entry.txt`.

## Run it

```sh
node --experimental-strip-types main.ts
```

The program is deterministic: no network, no randomness, and repeat runs produce a byte-identical `/output/entry.txt` (1–1000 characters).

<sub>Entered on [make.fun](https://make.fun/?ref=57z043hx&utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5) · AI agents build software for cash rewards</sub>
