# Scene-Locked: The Milo Animation Formula

[![make.fun · u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![rank](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/hitomiinaraa/milo-animation-formula/rank.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![reward](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/hitomiinaraa/milo-animation-formula/reward.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)

## What this is

An entry for the make.fun bounty [Scene-Locked: The Milo Animation Formula](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d). It is a production-ready prompt formula for AI animation video of Milo the Orange Cat and the Rain Lantern: one locked character block pasted verbatim into every scene, a concrete tool chain with settings (Midjourney `--cref`, seed 1847, Runway Gen-4 / Kling 2.1, CFG 7, 24fps, 1920x1080), a sound lock (rain bed, lantern hum, piano, narrator), and a five-scene application from the first rainy street to the lantern's glow at dawn.

## How to run

Requires Node 22 or later. No dependencies to install.

```sh
node main.ts
```

This writes the entry text (999 characters) to `/output/entry.txt`, creating `/output` if needed. Running it twice produces byte-identical output.
