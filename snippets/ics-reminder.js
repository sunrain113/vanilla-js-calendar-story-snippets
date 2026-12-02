import { parseYmd, addDaysYmd } from "./date-unlock.js";

function pad2(n) {
  return n < 10 ? "0" + n : String(n);
}

export function icsEscape(str) {
  return String(str || "")
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}

/**
 * Generates an RFC 5545 multi-day floating-time VCALENDAR string
 * with a local 09:00 AM VALARM trigger per door (no server or email collection needed).
 */
export function buildFloatingIcsText({
  title,
  startStr,
  count = 24,
  shareUrl,
  domain = "digitaleradventskalender.com"
}) {
  const base = parseYmd(startStr);
  const nowStamp = new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Digitaler Adventskalender//DE",
    "CALSCALE:GREGORIAN"
  ];

  for (let i = 0; i < count; i++) {
    const d = addDaysYmd(base, i);
    const ymd = `${d.y}${pad2(d.m)}${pad2(d.d)}`;
    lines.push(
      "BEGIN:VEVENT",
      `UID:tuerchen-${i + 1}-${ymd}@${domain}`,
      `DTSTAMP:${nowStamp}`,
      `DTSTART:${ymd}T090000`,
      "DURATION:PT15M",
      `SUMMARY:${icsEscape(`Türchen ${i + 1} — ${title}`)}`,
      `DESCRIPTION:${icsEscape(`Öffne dein heutiges Türchen unter: ${shareUrl}`)}`,
      "BEGIN:VALARM",
      "ACTION:DISPLAY",
      `DESCRIPTION:${icsEscape("Neues Adventskalender-Türchen bereit!")}`,
      "TRIGGER:PT0M",
      "END:VALARM",
      "END:VEVENT"
    );
  }

  lines.push("END:VCALENDAR");
  return lines.join("\r\n");
}

export function buildFloatingIcsBlob(opts) {
  return new Blob([buildFloatingIcsText(opts)], {
    type: "text/calendar;charset=utf-8"
  });
}
