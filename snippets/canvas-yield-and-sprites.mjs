/**
 * INP-safe main-thread yielding (`scheduler.yield()` + fallback) and palette
 * sprite caching so 2D Canvas particle trees do not recalculate `shadowBlur` every frame.
 */

/**
 * Yield to the browser event loop before heavy client-side PNG/QR rendering.
 * Uses `scheduler.yield()` when supported so user input stays responsive.
 *
 * @returns {Promise<void>}
 */
export function yieldToMain() {
  if (typeof globalThis !== "undefined" && globalThis.scheduler && typeof globalThis.scheduler.yield === "function") {
    return globalThis.scheduler.yield();
  }
  return new Promise((resolve) => setTimeout(resolve, 0));
}

/**
 * Memoize expensive radial-glow or ornament offscreen sprites by palette key.
 * Each palette entry is computed at most once and reused on cache hits.
 *
 * @template T
 * @param {Record<string, object>} palettes - Map of named preset palettes.
 * @param {(key: string, palette: object) => T} drawSprite - Factory that builds sprites for one palette.
 * @returns {{get: (key: string) => T, has: (key: string) => boolean, clear: () => void, size: () => number}}
 */
export function createSpriteCache(palettes, drawSprite) {
  if (!palettes || typeof palettes !== "object") {
    throw new TypeError("Expected palettes map object");
  }
  if (typeof drawSprite !== "function") {
    throw new TypeError("Expected drawSprite factory function");
  }
  const cache = new Map();
  const keys = Object.keys(palettes);
  if (!keys.length) {
    throw new RangeError("Palettes map must contain at least one preset key");
  }
  const defaultKey = keys[0];

  return {
    get(key) {
      const resolvedKey = Object.prototype.hasOwnProperty.call(palettes, key) ? key : defaultKey;
      if (!cache.has(resolvedKey)) {
        cache.set(resolvedKey, drawSprite(resolvedKey, palettes[resolvedKey]));
      }
      return cache.get(resolvedKey);
    },
    has(key) {
      return cache.has(key);
    },
    clear() {
      cache.clear();
    },
    size() {
      return cache.size;
    }
  };
}
