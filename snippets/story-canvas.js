/**
 * Client-side 1080x1920 (9:16) Instagram/WhatsApp Story PNG generator using HTML Canvas.
 */

export const DEFAULT_STORY_THEME = {
  bg: "#12374C",
  accent: "#E59A38",
  text: "#F3F6FA",
  pillBg: "#FFFFFF",
  pillText: "#102033"
};

export function wrapCanvasText(ctx, text, x, y, maxW, lineH, maxLines) {
  const words = String(text || "").split(/\s+/).filter(Boolean);
  let line = "";
  let drawn = 0;

  for (let i = 0; i < words.length; i++) {
    const test = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(test).width > maxW && line) {
      ctx.fillText(line, x, y);
      y += lineH;
      drawn++;
      line = words[i];
      if (maxLines && drawn >= maxLines - 1) break;
    } else {
      line = test;
    }
  }

  if (line) {
    ctx.fillText(line, x, y);
    y += lineH;
  }
  return y;
}

export function renderStoryCanvas({
  title = "Mein Adventskalender",
  subtitle = "",
  code = "",
  domainLabel = "digitaleradventskalender.com/code",
  theme = DEFAULT_STORY_THEME
}) {
  const c = document.createElement("canvas");
  c.width = 1080;
  c.height = 1920;
  const ctx = c.getContext("2d");

  ctx.fillStyle = theme.bg;
  ctx.fillRect(0, 0, 1080, 1920);

  ctx.strokeStyle = theme.accent;
  ctx.lineWidth = 6;
  ctx.strokeRect(56, 56, 968, 1808);
  ctx.lineWidth = 2;
  ctx.strokeRect(76, 76, 928, 1768);

  ctx.textAlign = "center";
  ctx.fillStyle = theme.accent;
  ctx.font = "700 30px 'Source Sans 3', sans-serif";
  ctx.fillText("DIGITALER ADVENTSKALENDER", 540, 210);

  ctx.fillStyle = theme.text;
  ctx.font = "700 64px 'Fraunces', Georgia, serif";
  const nextY = wrapCanvasText(ctx, title, 540, 380, 820, 80, 3);

  ctx.font = "400 36px 'Source Sans 3', sans-serif";
  ctx.fillStyle = theme.text;
  wrapCanvasText(ctx, subtitle, 540, Math.max(nextY + 40, 620), 780, 50, 3);

  const boxY = 870;
  ctx.fillStyle = theme.pillBg;
  ctx.beginPath();
  ctx.roundRect(130, boxY, 820, 310, 28);
  ctx.fill();
  ctx.strokeStyle = theme.accent;
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.fillStyle = theme.pillText;
  ctx.font = "600 28px 'Source Sans 3', sans-serif";
  ctx.fillText("GIB DIESEN CODE EIN AUF", 540, boxY + 86);
  ctx.font = "700 62px 'Source Sans 3', sans-serif";
  ctx.fillText(code, 540, boxY + 184);
  ctx.font = "600 31px 'Source Sans 3', sans-serif";
  ctx.fillText(domainLabel, 540, boxY + 258);

  ctx.fillStyle = theme.accent;
  ctx.font = "600 31px 'Source Sans 3', sans-serif";
  ctx.fillText("Kostenlos · Ohne Anmeldung · 1–3 Türchen pro Person", 540, 1460);
  ctx.fillStyle = theme.text;
  ctx.font = "400 27px 'Source Sans 3', sans-serif";
  ctx.fillText("Oder teile den direkten Link als Instagram Story-Sticker", 540, 1525);

  return c;
}
