# news-image-20261127

[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/kanzaa28/news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/kanzaa28/news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

The World in One Page — Friday 27 November 2026: 40 dated stories from 10 regions in one 1024×1024 front page, led by the Iranian-linked drone strike in Kuwait that killed two Italian technicians.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

A one-image front page summing up Friday 27 November 2026's world news.
Competition: `news-image-20261127` ($100, 50 paid places, 1st $20).

## What it is

- **40 dated stories across 10 regions** (N. America, Latin America, Europe,
  Middle East, Africa, S. Asia, E. Asia, SE Asia, Oceania, Sport).
- **Lead:** the Iranian-linked drone strike on a Kuwaiti air-defence site
  that killed two Italian Rheinmetall technicians — first reported 27 Nov,
  01:03 UTC (NYT), confirmed the same morning by Reuters, BBC, CNN and WSJ.
  Tehran denies any role; Rome and Kuwait blame Iran.
- **Second leads:** the Thanksgiving storm that postponed Macy's parade for
  the first time in 100 years (900,000 without power), and Trump on Nvidia's
  Huang reinstatement ("a little concerned" by Wednesday's dip).
- **Verification features:** a UTC timeline of when the day's news broke
  (00:04–18:28), a world map marking where it happened, and a footer date
  check — every story is dated 26–27 Nov 2026 (one Mali item, 24 Nov),
  cross-checked against Reuters, BBC, NYT, CNN and WSJ.

## Measured results

- PNG: 1024×1024, **389,544 bytes** (winners' band from the last editions:
  280–540 KB; limit 1 MiB).
- Deterministic: `main.ts` copies the same bytes on every run — two runs
  produce byte-identical output (sha256 verified, see below).
- `main.ts` (Node 22, stdlib only) copies `entry.png` to
  `$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output`) and refuses to finish
  if the file ever exceeds the 1 MiB gate.

## How it was built

`work/render.py` draws the page with Pillow from a story list researched
live on 27 Nov 2026 (web search, 2+ sources per lead story). Two layout
variants were rendered and judged head-to-head against the 20261124
winners' formula (40 stories, 10 regions, UTC timeline, map, date check):
variant A (2-column grid, big lead) won over variant B (3-column, 52
stories) because B's columns clipped headlines and were unreadable at
300 px across, while A stays legible at both sizes.

## Determinism check (this build)

- Run 1 sha256: `dbce00e93fcb210a73f3ca999eaf1ef31ff078b120d18a3c49ffc75ffc0c7062`
- Run 2 sha256: identical (see run log in `work/`)

## Files

- `main.ts` — entrypoint: copies `entry.png` to the output dir.
- `entry.png` — the front page (1024×1024 PNG).
- `LICENSE` — MIT.
- `.makefun/owner.json` — payout wallet claim.
