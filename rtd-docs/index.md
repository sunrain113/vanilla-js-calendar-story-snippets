# Vanilla JS Calendar & 9:16 Story Snippets

> **[📘 Read the Docs](https://vanilla-js-calendar-story-snippets.readthedocs.io/en/latest/)** · **[🏛️ Zenodo DOI `10.5281/zenodo.25320163`](https://zenodo.org/records/25320163)** · **[🗄️ Internet Archive](https://archive.org/details/vanilla-js-calendar-story-snippets-v1.2.1)** · **[📦 JSR Package](https://jsr.io/@sunrain113/vanilla-js-calendar-story-snippets)** · **[🤗 Hugging Face Space](https://huggingface.co/spaces/jacksong113/wichteln-mrv-ics-sandbox)** · **[🧱 Neocities Mirror](https://jacksong113.neocities.org/adventskalender-de)** · **[🏔️ Codeberg Pages](https://jacksong.codeberg.page/vanilla-js-calendar-story-snippets/)** · **[🧰 SourceForge](https://sourceforge.net/projects/vanilla-calendar-story-js/)** · **[🌐 GitHub Pages Playground](https://sunrain113.github.io/vanilla-js-calendar-story-snippets/)** · **[🎄 Digitaler Adventskalender](https://digitaleradventskalender.com/)** · **[🗂️ Carrd](https://jacksong113.carrd.co/)** · **[🔗 Beacons](https://beacons.ai/jacksong113)** <!-- TIER2_TOP_BAR -->

> **Live interactive demo:** [Wichteln Solver & Sprite-Cached Canvas Playground](https://sunrain113.github.io/vanilla-js-calendar-story-snippets/)

Zero-dependency vanilla JavaScript patterns extracted from building **[Digitaler Adventskalender](https://digitaleradventskalender.com/)** — a free, no-login, zero-upload German advent calendar builder that runs entirely in the browser.

## What Is Inside

| Module | What It Solves | Link in Live App |
|---|---|---|
| [`snippets/date-unlock.js`](https://github.com/sunrain113/vanilla-js-calendar-story-snippets/blob/main/snippets/date-unlock.js) | `Temporal.PlainDate`-first local calendar arithmetic & timezone-safe midnight unlocks | [Digitaler Adventskalender](https://digitaleradventskalender.com/) |
| [`snippets/ics-reminder.js`](https://github.com/sunrain113/vanilla-js-calendar-story-snippets/blob/main/snippets/ics-reminder.js) | RFC 5545 multi-day **floating-time `.ics` reminders** (`VALARM`) without collecting user emails | [Collaborative Group Mode](https://digitaleradventskalender.com/mit-freunden) |
| [`snippets/seeded-shuffle.js`](https://github.com/sunrain113/vanilla-js-calendar-story-snippets/blob/main/snippets/seeded-shuffle.js) | Deterministic **FNV-1a + xorshift32** Fisher-Yates door permutation synced across recipients by ID | [Teams & Business Guide](https://digitaleradventskalender.com/fuer-teams) |
| [`snippets/story-canvas.js`](https://github.com/sunrain113/vanilla-js-calendar-story-snippets/blob/main/snippets/story-canvas.js) | Client-side `1080×1920` (**9:16 Story PNG**) renderer with automatic line wrapping | [Story Access Code Entry](https://digitaleradventskalender.com/code) |
| [`snippets/privacy-media-embed.js`](https://github.com/sunrain113/vanilla-js-calendar-story-snippets/blob/main/snippets/privacy-media-embed.js) | Strict `https:` sanitizer + click-to-load `youtube-nocookie.com` & localized `open.spotify.com/intl-*` parser | [Free Alternatives Comparison](https://digitaleradventskalender.com/alternativen) |
| [`snippets/audio-guard-and-balance.js`](https://github.com/sunrain113/vanilla-js-calendar-story-snippets/blob/main/snippets/audio-guard-and-balance.js) | Capture-phase single-active `<audio>` guard + synchronous free vs. paid balance pre-check | [Pricing & Song Demo](https://digitaleradventskalender.com/preise) |
| [`snippets/wichteln-derangement.mjs`](https://github.com/sunrain113/vanilla-js-calendar-story-snippets/blob/main/snippets/wichteln-derangement.mjs) | Backtracking constraint derangement solver + UTF-8 URL-safe reveal tokens for German umlauts | [Wichteln Online Auslosen](https://digitaleradventskalender.com/wichteln-auslosen) |
| [`snippets/canvas-yield-and-sprites.mjs`](https://github.com/sunrain113/vanilla-js-calendar-story-snippets/blob/main/snippets/canvas-yield-and-sprites.mjs) | `scheduler.yield()` INP helper + offscreen Canvas glow-sprite palette cache | [Musikalische Weihnachtsgrüße & QR-Sticker](https://digitaleradventskalender.com/weihnachtsgruesse-mit-musik) |

## Quick Usage

### 1. Generate a 24-Day Floating-Time `.ics` File (Zero Backend)

```js
import { buildFloatingIcsBlob } from "./snippets/ics-reminder.js";

const blob = buildFloatingIcsBlob({
  title: "24 kleine Freuden im Dezember",
  startStr: "2026-12-01",
  count: 24,
  shareUrl: "https://digitaleradventskalender.com/?c=EXAMPLE123"
});

const url = URL.createObjectURL(blob);
```

Because `DTSTART:YYYYMMDDT090000` omits any trailing `Z` timezone suffix, Apple Calendar, Google Calendar, and Outlook automatically trigger each morning alert at `09:00` in the recipient's own local timezone.

### 2. Deterministic Calendar Door Shuffle

```js
import { doorOrder } from "./snippets/seeded-shuffle.js";

// Always produces the exact same shuffled layout for a shared calendar ID
const layout = doorOrder(24, true, "CALENDAR_PUBLIC_ID");
```

### 3. Single-Active `<audio>` Guard & Instant Dual-Balance Pre-Check

```js
import {
  attachSingleActiveAudioGuard,
  checkDualCreditPrecheck
} from "./snippets/audio-guard-and-balance.js";

// Pause sibling demo/custom MP3 players when a visitor starts playing one track
const detachAudioGuard = attachSingleActiveAudioGuard(document);

// Fail fast in UI before firing a network call when free mini-game credits cannot fund AI endpoints
const check = checkDualCreditPrecheck({
  freeBalance: 3,
  paidBalance: 0,
  requiredCost: 5,
  mode: "paid_only"
});
// -> { ok: false, shortfall: 5, action: "prompt_purchase_or_fallback", ... }
```

### 4. Wichteln Draw & Sprite-Cached Canvas Exports

```js
import { solveWichtelnDraw, encodeRevealToken } from "./snippets/wichteln-derangement.mjs";
import { yieldToMain, createSpriteCache } from "./snippets/canvas-yield-and-sprites.mjs";

const assignments = solveWichtelnDraw(["Jonas", "Clara", "David", "Jürgen"], [["Clara", "David"]]);
const secretToken = encodeRevealToken({ g: assignments[0].giver, t: assignments[0].receiver });
await yieldToMain();
```

### 5. Run Unit Tests (Node >= 18)

```bash
npm test
```

## Live Examples & Related Resources

- **Interactive Browser Sandboxes & Mirrors (Tier-2 / Live Demos):**
  - GitHub Pages Sandbox: https://sunrain113.github.io/vanilla-js-calendar-story-snippets/
  - GitHub Public Gist (MRV Wichteln Solver + UTF-8 `#r=` Token Codec): https://gist.github.com/sunrain113/d6da192433c90ce08e2f022111163b7a
  - CodePen Interactive Sandbox: https://codepen.io/Jack-Song/pen/qEmGbrY
  - JSFiddle Interactive Sandbox: https://jsfiddle.net/rLd1cvfp/
- Main builder (`7`, `12`, `24`, or `25` doors, zero login): https://digitaleradventskalender.com/
- Online Wichteln generator without email collection: https://digitaleradventskalender.com/wichteln-auslosen
- Musical Christmas greeting card & printable QR gift sticker: https://digitaleradventskalender.com/weihnachtsgruesse-mit-musik
- Shared friends board (`1–3` doors per guest via link or 9:16 code): https://digitaleradventskalender.com/mit-freunden
- Teams & remote office guide: https://digitaleradventskalender.com/fuer-teams
- 24 creative door ideas: https://digitaleradventskalender.com/ideen-tuerchen
- Story access code entry: https://digitaleradventskalender.com/code
- Browser mini-games for virtual door wrap skins (`2–4 ❄️`): https://digitaleradventskalender.com/spiele
- Free alternatives guide: https://digitaleradventskalender.com/alternativen

<!-- TIER2_MIRRORS_START -->
## Documentation, Permanent DOI & Interactive Mirrors

- **Technical Documentation (Read the Docs):** [vanilla-js-calendar-story-snippets.readthedocs.io/en/latest/](https://vanilla-js-calendar-story-snippets.readthedocs.io/en/latest/)
- **Citable Software Archive (CERN Zenodo):** [Record `25320163` — DOI `10.5281/zenodo.25320163`](https://zenodo.org/records/25320163)
- **Internet Archive Release Snapshot (1.2.1):** [archive.org/details/vanilla-js-calendar-story-snippets-v1.2.1](https://archive.org/details/vanilla-js-calendar-story-snippets-v1.2.1)
- **JSR Registry (`@sunrain113/vanilla-js-calendar-story-snippets`):** [jsr.io/@sunrain113/vanilla-js-calendar-story-snippets](https://jsr.io/@sunrain113/vanilla-js-calendar-story-snippets)
- **Hugging Face Static Space (Umlaut-Safe MRV Wichteln & ICS Sandbox):** [huggingface.co/spaces/jacksong113/wichteln-mrv-ics-sandbox](https://huggingface.co/spaces/jacksong113/wichteln-mrv-ics-sandbox) ([Direct Static App](https://jacksong113-wichteln-mrv-ics-sandbox.static.hf.space/index.html))
- **Neocities Static Mirror:** [jacksong113.neocities.org/adventskalender-de](https://jacksong113.neocities.org/adventskalender-de)
- **GitHub Pages MRV Constraint Solver & Token Playground:** [sunrain113.github.io/vanilla-js-calendar-story-snippets/](https://sunrain113.github.io/vanilla-js-calendar-story-snippets/)
- **Codeberg Mirror & Codeberg Pages:** [Codeberg Repository](https://codeberg.org/jacksong/vanilla-js-calendar-story-snippets) · [Codeberg Pages Static Sandbox](https://jacksong.codeberg.page/vanilla-js-calendar-story-snippets/)
- **Open-Source Index:** [SourceForge](https://sourceforge.net/projects/vanilla-calendar-story-js/) · [Black Duck Open Hub](https://openhub.net/p/vanilla-js-calendar-story-snippets)
- **Runnable Single-File Micro-Demos:** [GitHub Gist](https://gist.github.com/sunrain113/d6da192433c90ce08e2f022111163b7a) · [CodePen](https://codepen.io/Jack-Song/pen/qEmGbrY) · [JSFiddle](https://jsfiddle.net/rLd1cvfp/)
- **Project Hubs:** [Carrd Portfolio](https://jacksong113.carrd.co/) · [Beacons Hub](https://beacons.ai/jacksong113)

### Citation (BibTeX)

``bibtex
@software{song_2026_vanilla_js_calendar_snippets,
  author       = {Song, Jack},
  title        = {Vanilla JS Calendar, MRV Gift-Draw Solver & Story Export Snippets},
  year         = 2026,
  publisher    = {Zenodo},
  version      = {v1.2.1},
  doi          = {10.5281/zenodo.25320163},
  url          = {https://zenodo.org/records/25320163}
}
``
<!-- TIER2_MIRRORS_END -->

## License

[MIT](https://github.com/sunrain113/vanilla-js-calendar-story-snippets/blob/main/LICENSE)
