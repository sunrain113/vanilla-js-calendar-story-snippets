import assert from "node:assert/strict";
import { parseYmd, addDaysYmd, cmpYmd, fmtDeLong } from "./snippets/date-unlock.js";
import { buildFloatingIcsText, icsEscape } from "./snippets/ics-reminder.js";
import { doorOrder } from "./snippets/seeded-shuffle.js";
import { wrapCanvasText } from "./snippets/story-canvas.js";
import { safeHttpsUrl, parseMedia } from "./snippets/privacy-media-embed.js";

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

console.log("All 5 snippet test groups passed.");
