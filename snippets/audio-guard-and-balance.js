/**
 * Single-active <audio> playback coordinator + synchronous dual-balance
 * (earned cosmetic credits vs purchased AI credits) pre-check helpers.
 */

function isAudioElement(node) {
  return Boolean(node && typeof node.tagName === "string" && node.tagName.toUpperCase() === "AUDIO");
}

/**
 * Ensures only one <audio> player inside `root` plays at a time.
 * Uses capture-phase `play` delegation because HTMLMediaElement `play` events do not bubble.
 */
export function attachSingleActiveAudioGuard(root = typeof document !== "undefined" ? document : null) {
  if (!root || typeof root.addEventListener !== "function") {
    return () => {};
  }

  const onPlay = (event) => {
    const target = event?.target;
    if (!isAudioElement(target) || typeof root.querySelectorAll !== "function") return;
    for (const player of root.querySelectorAll("audio")) {
      if (player !== target && !player.paused && typeof player.pause === "function") {
        player.pause();
      }
    }
  };

  root.addEventListener("play", onPlay, true);
  return () => root.removeEventListener("play", onPlay, true);
}

/**
 * Evaluates whether a user action can run immediately without a doomed backend request.
 * In `paid_only` mode (used for AI endpoints), free earned credits cannot cover the cost.
 */
export function checkDualCreditPrecheck({
  freeBalance = 0,
  paidBalance = 0,
  requiredCost = 0,
  mode = "paid_only"
} = {}) {
  const free = Math.max(0, Math.floor(Number(freeBalance) || 0));
  const paid = Math.max(0, Math.floor(Number(paidBalance) || 0));
  const cost = Math.max(0, Math.floor(Number(requiredCost) || 0));
  const paidOnly = mode === "paid_only";
  const spendable = paidOnly ? paid : free + paid;
  const shortfall = Math.max(0, cost - spendable);

  return {
    ok: shortfall === 0,
    shortfall,
    paidOnly,
    requiredCost: cost,
    freeBalance: free,
    paidBalance: paid,
    spendableBalance: spendable,
    action: shortfall === 0 ? "proceed" : "prompt_purchase_or_fallback"
  };
}
