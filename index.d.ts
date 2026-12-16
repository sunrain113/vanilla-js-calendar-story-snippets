export interface YmdDate {
  y: number;
  m: number;
  d: number;
}

export interface FloatingIcsOptions {
  title: string;
  startStr: string;
  count?: number;
  shareUrl: string;
  domain?: string;
}

export interface StoryTheme {
  bg: string;
  accent: string;
  text: string;
  pillBg: string;
  pillText: string;
}

export interface RenderStoryCanvasOptions {
  title?: string;
  subtitle?: string;
  code?: string;
  domainLabel?: string;
  theme?: StoryTheme;
}

export interface ParsedMedia {
  url: string;
  label: string;
  embedUrl: string;
  kind: "youtube" | "spotify" | "link";
}

export interface DualCreditPrecheckOptions {
  freeBalance?: number;
  paidBalance?: number;
  requiredCost?: number;
  mode?: "paid_only" | "mixed";
}

export interface DualCreditPrecheckResult {
  ok: boolean;
  shortfall: number;
  paidOnly: boolean;
  requiredCost: number;
  freeBalance: number;
  paidBalance: number;
  spendableBalance: number;
  action: "proceed" | "prompt_purchase_or_fallback";
}

export interface WichtelnAssignment {
  giver: string;
  receiver: string;
}

export interface SpriteCache<T> {
  get(key: string): T;
  has(key: string): boolean;
  clear(): void;
  size(): number;
}

export function parseYmd(str: string): YmdDate;
export function todayYmd(): YmdDate;
export function addDaysYmd(ymd: YmdDate, days: number): YmdDate;
export function cmpYmd(a: YmdDate, b: YmdDate): number;
export function fmtDeLong(ymd: YmdDate): string;

export function icsEscape(str: string): string;
export function buildFloatingIcsText(opts: FloatingIcsOptions): string;
export function buildFloatingIcsBlob(opts: FloatingIcsOptions): Blob;

export function doorOrder(count: number, shuffle: boolean, seedStr?: string): number[];

export const DEFAULT_STORY_THEME: StoryTheme;
export function wrapCanvasText(
  ctx: unknown,
  text: string,
  x: number,
  y: number,
  maxW: number,
  lineH: number,
  maxLines?: number,
): number;
export function renderStoryCanvas(opts: RenderStoryCanvasOptions): unknown;

export function safeHttpsUrl(raw: string): string;
export function parseMedia(urlStr: string): ParsedMedia | null;

export function attachSingleActiveAudioGuard(root?: unknown): () => void;
export function checkDualCreditPrecheck(opts?: DualCreditPrecheckOptions): DualCreditPrecheckResult;

export function solveWichtelnDraw(
  names: string[],
  exclusions?: Array<[string, string]>,
  rng?: () => number,
): WichtelnAssignment[];
export function encodeRevealToken(payload: unknown): string;
export function decodeRevealToken(token: string): unknown;

export function yieldToMain(): Promise<void>;
export function createSpriteCache<T>(
  palettes: Record<string, Record<string, unknown>>,
  drawSprite: (key: string, palette: Record<string, unknown>) => T,
): SpriteCache<T>;
