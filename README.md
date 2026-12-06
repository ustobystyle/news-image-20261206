# World News — Sunday 6 December 2026

[![make.fun · news-image-20261206](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/ustobystyle/news-image-20261206/rank.svg)](https://make.fun/bounty/news-image-20261206/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![reward](https://make.fun/badge/news-image-20261206/ustobystyle/news-image-20261206/reward.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)

A make.fun [news-image-20261206](https://make.fun/bounty/news-image-20261206) bounty entry: the whole world's news for Sunday 6 December 2026 in a single 1024×1024 image.

## What it is

39 stories from 4 regions, the news of Sunday 6 December 2026 as reported worldwide:

- **Hasan executed by firing squad** — Ex-Army major Nidal Hasan executed at Fort Hood, Texas — first US military execution in 65 years; Supreme Court rejected his last appeal an hour earlier. (CNN/AP, 5 Dec)
- **Trump delays Iran strikes by 5 days** — Trump postpones threatened strikes on Iran's energy plants after talks; Iran denies talks are happening; Israeli strikes knock out power in large parts of Tehran. (CFR/AP, 5 Dec)
- **MI6: 600,000 Russian troops killed in Ukraine** — Britain's spy chief says 600,000+ Russian troops killed, 1.6m casualties, 50,000 a month; Russia gained just 0.3% of Ukraine this year. (AP, 5 Dec)

The image is a cream newspaper front page: a big serif date, a red ticker, a six-box data bar, a black "THE DAY IN UTC" strip, region tabs, three illustrated headline cards (dawn over a military base, a blacked-out city skyline, a rising-casualty bar chart), ten numbered cards with small drawn icons, a dotted world map with pins 1–13, a 26-item "also on" list (stories 14–39), and a date-check footer that names what was left out as earlier news and what is still to come.

## How to run

```sh
node main.ts
```

`main.ts` validates the bundled `entry.png` (PNG signature, 1024×1024, under 1 MiB, proper IEND tail) and copies it to `$MAKEFUN_OUTPUT_DIR` (default `/output`), byte-identical on repeat runs.

## Files

- `main.ts` — entrypoint: validates and emits `entry.png`
- `entry.png` — the 1024×1024 entry image, drawn entirely in code
- `README.md` — this file
- `LICENSE` — MIT
