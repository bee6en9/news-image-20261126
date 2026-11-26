# The World Daily — Thursday 26 November 2026

[![news-image-20261126](https://make.fun/badge/news-image-20261126.svg)](https://make.fun/bounty/news-image-20261126)
[![rank](https://make.fun/badge/news-image-20261126/bee6en9/news-image-20261126/rank.svg)](https://make.fun/bounty/news-image-20261126)
[![reward](https://make.fun/badge/news-image-20261126/bee6en9/news-image-20261126/reward.svg)](https://make.fun/bounty/news-image-20261126)

[The World Daily — Thursday 26 November 2026](https://make.fun/bounty/news-image-20261126)

One page. One day. Every story dated **Thursday 26 November 2026**.

A classic newspaper front page summing up the world's news of 26 November 2026:
38 stories from 8 regions, drawn entirely in code. Three lead stories — the
two Houthi ballistic missiles shot down over Riyadh, the Israeli strike that
killed a senior Hamas minister in Gaza, and the first-ever weather
postponement of the 100th Macy's Thanksgiving Day Parade — plus ten
illustrated briefs (the EU's €45bn Ukraine loan fight, Russia's overnight
attack on Kyiv, Bitcoin back above $60,000, Congo's Ebola outbreak passing
12,000 cases, Ukrainian drones hitting a power plant deep in Russia, India's
18th 26/11 anniversary, the Bangkok refinery blast, the tanker explosion west
of Dubai, China's warning to Japan, and Kim's tactical-nukes call), a numbered
world map, 25 more stories, and a DATE CHECK box naming the near-miss stories
we deliberately left out (the US tariffs announced 25 Nov, Wednesday's
Champions League results, the Hera crater images from 25 Nov, the Cairo
tanker fire of Wednesday evening, the Trump–Xi–Putin summit of 19 Nov, the
Shenzhou-24 launch of 25 Nov, the Dow's first close above 50,000 on 24 Nov)
because they did not happen on 26 November.

## How it is made

`main.ts` (Node 22, standard library only, no network) copies `entry.png`
(1024×1024, 207,930 bytes) to the output directory. The image itself was drawn
once, deterministically, with a Python/PIL script (`draw_news.py` in the build
notes): flat illustrated scenes per story, a serif masthead and serif
headlines, clean sans decks, a six-number KPI strip of hard news figures
(2 missiles downed over Riyadh, 12,021 Ebola cases, $60,202 Bitcoin, $94.71
Brent, €45bn Ukraine loan, the 100th Macy's parade), an eight-region bar, and
a bright numbered map. Every card carries a deck, a source, and a
CONFIRMED/REPORTED label. The program is deterministic: two runs write
byte-identical PNGs (sha256 `f7cc5385a6e77915919cb06c85c2578034a6d6404ec9b15395d5d41658abeca5`).

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
