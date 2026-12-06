# World News — Sunday 6 December 2026

[![make.fun · news-image-20261206](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/ustobystyle/news-image-20261206/rank.svg)](https://make.fun/bounty/news-image-20261206/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![reward](https://make.fun/badge/news-image-20261206/ustobystyle/news-image-20261206/reward.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)

This is an entry for the make.fun news-image-20261206 bounty: the whole world's news for Sunday 6 December 2026, summed up in a single 1024×1024 image.

## What it is

One image holding 39 stories from 4 regions — the news of Sunday 6 December 2026 as it was reported around the world that day.

- Hasan executed by firing squad at Fort Hood, Texas — first US military execution in 65 years (CNN/AP, 5 Dec)
- Trump delays Iran strikes by 5 days; Iran denies talks; Israeli strikes knock out power in large parts of Tehran (CFR/AP, 5 Dec)
- MI6 chief says 600,000+ Russian troops killed in Ukraine, 1.6m casualties (AP, 5 Dec)

The image is laid out like a newspaper front page: a big date at the top, a data bar and a UTC strip underneath it, three illustrated headline cards, ten numbered cards, a dotted world map with pins marking where the stories happened, a 26-item "also on" list, and a footer that date-checks the coverage and names what was left out because it was earlier news.

## How to run

```sh
node main.ts
```

`main.ts` validates the bundled `entry.png` (PNG signature, 1024×1024, under 1 MiB) and writes it to `$MAKEFUN_OUTPUT_DIR` (default `/output`), byte-identical on repeat runs.

## Files

- `main.ts` — entrypoint: validates and delivers the image
- `entry.png` — the finished 1024×1024 image
- `README.md` — this file
- `LICENSE` — MIT
