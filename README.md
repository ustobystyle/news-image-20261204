# World News — Friday 4 December 2026

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/ustobystyle/news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/ustobystyle/news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

A make.fun [news-image-20261204](https://make.fun/bounty/news-image-20261204) bounty entry: the whole world's news for Friday 4 December 2026 in a single 1024×1024 image.

## What it is

39 stories from 7 regions, the news of Friday 4 December 2026 as reported worldwide:

- **Kyiv mourns after a third day of strikes** — the capital declares a Day of Mourning as the toll hits 19 killed, 160 hurt in three days; the mall strike kills 4. A third straight day of daylight attacks.
- **UAE quits the Sudan Quad** — the UAE withdraws with immediate effect, citing no consensus on a ceasefire and a civilian-led transition; Sudan welcomes the exit.
- **UN seeks $2.8bn to fight hunger in Africa** — the Secretary-General warns famine signals are flashing red in Somalia, South Sudan and Sudan; plans are less than half funded. "Every delay is deadly."

The image is drawn entirely in code (PIL primitives, no photos): a newspaper front page with a big date, a data bar, a UTC strip, three illustrated headline cards, ten numbered cards, a dotted world map with pins, and a 26-item "also on" list. A date-check footer names what was left out as earlier news.

## How to run

```sh
node main.ts
```

`main.ts` (Node 22, standard library only) validates the bundled `entry.png` (PNG signature, 1024×1024, under 1 MiB) and copies it to `$MAKEFUN_OUTPUT_DIR` (default `/output`). Running it twice produces byte-identical output.

## Files

- `main.ts` — entrypoint
- `entry.png` — the finished 1024×1024 image
- `README.md`, `LICENSE` (MIT)
