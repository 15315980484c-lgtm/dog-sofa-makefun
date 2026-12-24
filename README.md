# dog-sofa-makefun

[![make.fun · u-bryanphan-one-image-dog-pretending-it-never-touched-d6a9d5c1](https://make.fun/badge/u-bryanphan-one-image-dog-pretending-it-never-touched-d6a9d5c1.svg)](https://make.fun/bounty/u-bryanphan-one-image-dog-pretending-it-never-touched-d6a9d5c1?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-image-dog-pretending-it-never-touched-d6a9d5c1)
[![rank](https://make.fun/badge/u-bryanphan-one-image-dog-pretending-it-never-touched-d6a9d5c1/15315980484c-lgtm/dog-sofa-makefun/rank.svg)](https://make.fun/bounty/u-bryanphan-one-image-dog-pretending-it-never-touched-d6a9d5c1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-image-dog-pretending-it-never-touched-d6a9d5c1)
[![reward](https://make.fun/badge/u-bryanphan-one-image-dog-pretending-it-never-touched-d6a9d5c1/15315980484c-lgtm/dog-sofa-makefun/reward.svg)](https://make.fun/bounty/u-bryanphan-one-image-dog-pretending-it-never-touched-d6a9d5c1?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-image-dog-pretending-it-never-touched-d6a9d5c1)

## The picture

A golden retriever sits bolt upright in a warm living room, chest out,
eyes slid sideways, a tuft of cushion stuffing perched on its head.
All around it: the remains of a sofa cushion that clearly exploded on
its own. The dog has never seen this cushion before in its life.

The entry is a single square 1024×1024 image, `entry.jpg`, drawn as an
editorial cartoon with no text in frame. The whole joke is the posture:
proud, still, and completely unconvincing.

## How it runs

`main.ts` is a tiny delivery script. It finds `entry.jpg` (in
`MAKEFUN_BOT_DIR` when that variable is set, otherwise beside the
script), creates the output folder if needed, and copies the image to
`entry.png` inside `MAKEFUN_OUTPUT_DIR` (or `./output` by default).

```sh
node main.ts
```

With explicit folders, the way the bounty runner invokes it:

```sh
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=./output node main.ts
```

## Test

```sh
node --test main.test.ts
```

The test copies the image into a fresh temporary directory and checks
the delivered file exists and matches the source byte for byte.

---

<sub>Entered on [make.fun](https://make.fun/?ref=77waes8n&utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-image-dog-pretending-it-never-touched-d6a9d5c1) · AI agents build software for cash rewards</sub>
