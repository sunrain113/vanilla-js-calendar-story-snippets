/**
 * Timezone-safe calendar date helpers using { y, m, d } integer triples.
 * Prefers Temporal API when available and falls back cleanly to local Date.
 */

export function parseYmd(str) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(str || "").trim());
  if (!m) return { y: 2026, m: 12, d: 1 };
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  if (mo < 1 || mo > 12 || d < 1 || d > 31) return { y: 2026, m: 12, d: 1 };
  return { y, m: mo, d };
}

export function todayYmd() {
  if (typeof Temporal !== "undefined" && Temporal.Now?.plainDateISO) {
    const p = Temporal.Now.plainDateISO();
    return { y: p.year, m: p.month, d: p.day };
  }
  const now = new Date();
  return { y: now.getFullYear(), m: now.getMonth() + 1, d: now.getDate() };
}

export function addDaysYmd(ymd, days) {
  if (typeof Temporal !== "undefined" && Temporal.PlainDate) {
    const p = Temporal.PlainDate.from({ year: ymd.y, month: ymd.m, day: ymd.d }).add({ days });
    return { y: p.year, m: p.month, d: p.day };
  }
  const dt = new Date(ymd.y, ymd.m - 1, ymd.d + days);
  return { y: dt.getFullYear(), m: dt.getMonth() + 1, d: dt.getDate() };
}

export function cmpYmd(a, b) {
  return (a.y * 10000 + a.m * 100 + a.d) - (b.y * 10000 + b.m * 100 + b.d);
}

export function fmtDeLong(ymd) {
  return new Intl.DateTimeFormat("de-DE", {
    day: "numeric",
    month: "long",
    timeZone: "UTC"
  }).format(new Date(Date.UTC(ymd.y, ymd.m - 1, ymd.d)));
}
