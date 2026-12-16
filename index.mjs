/* @ts-self-types="./index.d.ts" */
/**
 * Re-export entrypoint for Digitaler Adventskalender vanilla JS calendar, ICS,
 * Story PNG canvas, privacy media embed, and Wichteln derangement utilities.
 */
export { parseYmd, todayYmd, addDaysYmd, cmpYmd, fmtDeLong } from "./snippets/date-unlock.js";
export { icsEscape, buildFloatingIcsText, buildFloatingIcsBlob } from "./snippets/ics-reminder.js";
export { doorOrder } from "./snippets/seeded-shuffle.js";
export { DEFAULT_STORY_THEME, wrapCanvasText, renderStoryCanvas } from "./snippets/story-canvas.js";
export { safeHttpsUrl, parseMedia } from "./snippets/privacy-media-embed.js";
export { attachSingleActiveAudioGuard, checkDualCreditPrecheck } from "./snippets/audio-guard-and-balance.js";
export { solveWichtelnDraw, encodeRevealToken, decodeRevealToken } from "./snippets/wichteln-derangement.mjs";
export { yieldToMain, createSpriteCache } from "./snippets/canvas-yield-and-sprites.mjs";
