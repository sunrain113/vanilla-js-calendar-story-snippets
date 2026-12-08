import assert from "node:assert/strict";
import { parseYmd, addDaysYmd, cmpYmd, fmtDeLong } from "./snippets/date-unlock.js";
import { buildFloatingIcsText, icsEscape } from "./snippets/ics-reminder.js";
import { doorOrder } from "./snippets/seeded-shuffle.js";
import { wrapCanvasText } from "./snippets/story-canvas.js";
import { safeHttpsUrl, parseMedia } from "./snippets/privacy-media-embed.js";
import {
  attachSingleActiveAudioGuard,
  checkDualCreditPrecheck
} from "./snippets/audio-guard-and-balance.js";
import {
  solveWichtelnDraw,
  encodeRevealToken,
  decodeRevealToken
} from "./snippets/wichteln-derangement.mjs";
import {
  yieldToMain,
  createSpriteCache
} from "./snippets/canvas-yield-and-sprites.mjs";

// 1. Date helpers & German label formatting
const base = parseYmd("2026-12-01");
assert.deepEqual(base, { y: 2026, m: 12, d: 1 });
const door24 = addDaysYmd(base, 23);
assert.deepEqual(door24, { y: 2026, m: 12, d: 24 });
assert.ok(cmpYmd(base, door24) < 0);
assert.equal(fmtDeLong({ y: 2026, m: 12, d: 6 }), "6. Dezember");

// 2. Floating-time .ics reminder output
assert.equal(icsEscape("A; B, C\nD"), "A\\; B\\, C\\nD");
const ics = buildFloatingIcsText({
  title: "Unser Kalender; 2026",
  startStr: "2026-12-01",
  count: 2,
  shareUrl: "https://digitaleradventskalender.com/?c=ABC1234567"
});
assert.ok(ics.includes("\r\nDTSTART:20261201T090000\r\n"));
assert.ok(ics.includes("\r\nDTSTART:20261202T090000\r\n"));
assert.ok(!ics.includes("20261201T090000Z"));
assert.ok(ics.includes("SUMMARY:Türchen 1 — Unser Kalender\\; 2026"));

// 3. Seeded door shuffle stability & permutation validity
assert.deepEqual(doorOrder(4, false, "abc"), [1, 2, 3, 4]);
const s1 = doorOrder(24, true, "CAL998877");
const s2 = doorOrder(24, true, "CAL998877");
assert.deepEqual(s1, s2);
assert.deepEqual([...s1].sort((a, b) => a - b), Array.from({ length: 24 }, (_, i) => i + 1));

// 4. Story canvas text wrapper (with mock 2d context)
const drawn = [];
const mockCtx = {
  measureText: (t) => ({ width: t.length * 10 }),
  fillText: (t, x, y) => drawn.push({ t, x, y })
};
wrapCanvasText(mockCtx, "Digitaler Adventskalender mit Freunden", 540, 380, 180, 80, 3);
assert.equal(drawn.length, 3);

// 5. Privacy-first media parser & HTTPS sanitizer
assert.equal(safeHttpsUrl("javascript:alert(1)"), "");
assert.equal(safeHttpsUrl("http://example.com/a"), "");
assert.equal(
  parseMedia("https://youtu.be/dQw4w9WgXcQ")?.embedUrl,
  "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ"
);
assert.equal(
  parseMedia("https://open.spotify.com/intl-de/track/4cOdK2wGLETKBW3PvgPWqT")?.embedUrl,
  "https://open.spotify.com/embed/track/4cOdK2wGLETKBW3PvgPWqT"
);
assert.equal(parseMedia("https://example.org/gift")?.kind, "link");

// 6. Single-active <audio> coordinator & synchronous dual-balance pre-check
let capturedListener = null;
const mockPlayers = [
  { tagName: "AUDIO", paused: false, pauseCalls: 0, pause() { this.paused = true; this.pauseCalls += 1; } },
  { tagName: "AUDIO", paused: true, pauseCalls: 0, pause() { this.paused = true; this.pauseCalls += 1; } },
  { tagName: "AUDIO", paused: false, pauseCalls: 0, pause() { this.paused = true; this.pauseCalls += 1; } }
];
const mockRoot = {
  addEventListener(type, fn, capture) {
    if (type === "play" && capture === true) capturedListener = fn;
  },
  removeEventListener(type, fn, capture) {
    if (type === "play" && capture === true && capturedListener === fn) capturedListener = null;
  },
  querySelectorAll(sel) {
    return sel === "audio" ? mockPlayers : [];
  }
};
const detach = attachSingleActiveAudioGuard(mockRoot);
assert.equal(typeof capturedListener, "function");
mockPlayers[1].paused = false;
capturedListener({ target: mockPlayers[1] });
assert.equal(mockPlayers[0].pauseCalls, 1);
assert.equal(mockPlayers[1].pauseCalls, 0);
assert.equal(mockPlayers[2].pauseCalls, 1);
detach();
assert.equal(capturedListener, null);

const blockedAi = checkDualCreditPrecheck({
  freeBalance: 3,
  paidBalance: 0,
  requiredCost: 5,
  mode: "paid_only"
});
assert.equal(blockedAi.ok, false);
assert.equal(blockedAi.shortfall, 5);
assert.equal(blockedAi.action, "prompt_purchase_or_fallback");

const okWrap = checkDualCreditPrecheck({
  freeBalance: 3,
  paidBalance: 1,
  requiredCost: 4,
  mode: "free_or_paid"
});
assert.equal(okWrap.ok, true);
assert.equal(okWrap.shortfall, 0);
assert.equal(okWrap.action, "proceed");

// 7. Constraint Wichteln derangement & German umlaut/eszett UTF-8 reveal tokens
const wgNames = ["Jonas", "Clara", "David", "Jürgen", "Bärbel", "Lukas"];
const wgExcl = [
  ["Clara", "David"],
  ["Jürgen", "Bärbel"]
];
const draw = solveWichtelnDraw(wgNames, wgExcl);
assert.equal(draw.length, wgNames.length);
assert.equal(new Set(draw.map((d) => d.receiver)).size, wgNames.length);
for (const { giver, receiver } of draw) {
  assert.notEqual(giver, receiver);
  assert.ok(
    !(
      (giver === "Clara" && receiver === "David") ||
      (giver === "David" && receiver === "Clara") ||
      (giver === "Jürgen" && receiver === "Bärbel") ||
      (giver === "Bärbel" && receiver === "Jürgen")
    )
  );
}
assert.throws(
  () => solveWichtelnDraw(["Max", "Lena", "Tim"], [["Max", "Lena"], ["Max", "Tim"]]),
  /Unsatisfiable Wichteln constraints/
);

const tokenDe = encodeRevealToken({ g: "Jürgen", t: "Straße Größe 24", org: "WG Kreuzberg" });
assert.ok(/^[A-Za-z0-9_-]+$/.test(tokenDe));
assert.deepEqual(decodeRevealToken(tokenDe), { g: "Jürgen", t: "Straße Größe 24", org: "WG Kreuzberg" });

// 8. Canvas yieldToMain & sprite cache deduplication
await yieldToMain();
let buildCalls = 0;
const cache = createSpriteCache(
  { frost: { colors: ["#AEE3FF"] }, bordeaux: { colors: ["#8E1B2B"] } },
  (key, pal) => {
    buildCalls += 1;
    return { key, sprites: pal.colors.map((c) => `sprite:${c}`) };
  }
);
const sFrost1 = cache.get("frost");
const sFrost2 = cache.get("frost");
const sFallback = cache.get("unknown-preset");
assert.equal(sFrost1, sFrost2);
assert.equal(sFallback, sFrost1);
assert.equal(buildCalls, 1, "Sprite factory must build each palette only once");
cache.get("bordeaux");
assert.equal(buildCalls, 2);
assert.equal(cache.size(), 2);

console.log("All 8 snippet test groups passed.");
