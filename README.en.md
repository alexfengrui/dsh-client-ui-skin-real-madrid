<div align="center">

# ⚪👑 dsh-client-ui-skin-real-madrid

**Real Madrid dual-mode skin · DeepSeek Harness**

English | [简体中文](README.md)

![License](https://img.shields.io/badge/code-MIT-blue) ![Assets](https://img.shields.io/badge/assets-CC%20BY--NC--SA%204.0-orange) ![dsh-plugin](https://img.shields.io/badge/topic-dsh--plugin-8A2BE2)

</div>

> ⚠️ **Unofficial fan work.**
> Not affiliated with or endorsed by Real Madrid C.F., Adidas, or DeepSeek. The club crest is a trademark of Real Madrid C.F., included for **personal non-commercial use only**. See [LICENSE](LICENSE).

## Preview

Follows the DeepSeek Harness appearance setting (Light / Dark / System) and switches in real time:

| Mode | Design language | Background |
|---|---|---|
| 🌙 **Dark** | AWAY 25/26 kit language: navy + pale gold accents | Bernabéu match-night panorama (stands, floodlights, pitch) |
| ☀️ **Light** | HOME 25/26 kit language: warm white + gold trim + black stripes | Warm-white jacquard pinstripes + gold crown glow |

**Background-layer decorations** (always behind content, zero occlusion):

- Gold-outlined italic **"1902" jersey-number watermark** (bottom right)
- Full-color **Real Madrid crest** (bottom right corner)
- **REAL MADRID** wordmark + **HALA MADRID · 1902** caption (bottom left)

**Interface elements**:

- Gold-navy-gold **hairline** across the top
- **Three black stripes** (home-kit sleeve motif) + Club-World-Cup-style **gold badge**, top right
- Sidebar **gold seam**, composer card **gold trim + royal glow**
- Dual-direction **jacquard weave** texture (gold 65° + ink 115°)
- Full `--dsw-alias-*` token override (52 declarations, `!important` grade)

## Install

```sh
dsh plugin --profile web add https://github.com/alexfengrui/dsh-client-ui-skin-real-madrid
```

Replace `<your-org>` with your organization identifier and run `launchctl kickstart -k "gui/$UID/com.<your-org>.deepseek-harness"` or use your usual method to restart Harness. Then refresh the page.

## Uninstall

```sh
dsh plugin --profile web remove dsh-client-ui-skin-real-madrid
```

Restart to restore the stock appearance.

## Requirements

- DeepSeek Harness `0.1.0-rc.6`+ (web profile)
- No other dependencies: all assets are embedded as data URIs — single-file distribution

## How it works

The plugin registers one web client module that injects multi-layer backgrounds and token overrides into the app frame layer (`#root > div > div`):

- Decorations (1902 / crest / wordmark) are implemented as **CSS multiple background layers** — always behind all content, never blocking inputs or text
- 52 `--dsw-alias-*` / `--dsw-specific-*` tokens are overridden with `!important` (outranks ThemePresenter's inline writes)
- The dark/light token sets mirror the away/home kit color languages

## Assets & License

| Asset | Source | License |
|---|---|---|
| Code | this repo | MIT |
| Stadium photos (night/day) | Unsplash | Unsplash License |
| Real Madrid club crest | official crest | Trademark of Real Madrid C.F. — **personal non-commercial use only**, no commercial redistribution |

See [LICENSE](LICENSE) and [NOTICE](NOTICE).

## Rights & Takedown Policy

This is a **free, non-commercial** fan work. If you believe any content here (including the club crest or wordmarks) infringes your rights, open a GitHub issue immediately — verified infringements will be removed within **24 hours**.

## Compatibility

- Developed and tested on DeepSeek Harness `0.1.1-rc.2` (macOS, web profile)
- Both modes verified with headless-browser screenshots

---

<div align="center">

**HALA MADRID · 1902** ⚪👑

</div>
