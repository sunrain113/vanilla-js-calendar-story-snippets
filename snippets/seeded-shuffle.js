/**
 * Deterministic Fisher-Yates door permutation using FNV-1a + xorshift32.
 * Guarantees every visitor opening the same calendar ID sees the exact same grid order.
 */
export function doorOrder(count, shuffle, seedStr) {
  const arr = [];
  for (let i = 1; i <= count; i++) arr.push(i);
  if (!shuffle) return arr;

  let h = 2166136261;
  const s = String(seedStr || "advent");
  for (let j = 0; j < s.length; j++) {
    h ^= s.charCodeAt(j);
    h = Math.imul(h, 16777619);
  }

  for (let k = arr.length - 1; k > 0; k--) {
    h ^= h << 13;
    h ^= h >>> 17;
    h ^= h << 5;
    const idx = (h >>> 0) % (k + 1);
    const tmp = arr[k];
    arr[k] = arr[idx];
    arr[idx] = tmp;
  }

  return arr;
}
