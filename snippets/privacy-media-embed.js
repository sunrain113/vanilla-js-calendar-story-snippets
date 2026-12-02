/**
 * Strict HTTPS sanitization + click-to-load privacy embed parser
 * for YouTube (youtube-nocookie.com) and Spotify (localized intl-* routes).
 */

export function safeHttpsUrl(raw) {
  let s = String(raw || "").trim();
  if (!s) return "";
  if (!/^https?:\/\//i.test(s)) s = "https://" + s;
  try {
    const u = new URL(s);
    if (u.protocol !== "https:") return "";
    return u.toString();
  } catch {
    return "";
  }
}

export function parseMedia(urlStr) {
  const clean = safeHttpsUrl(urlStr);
  if (!clean) return null;
  try {
    const u = new URL(clean);
    const h = u.hostname.replace(/^www\./, "");
    if (h === "youtu.be" || h === "youtube.com" || h === "m.youtube.com") {
      let vid = "";
      if (h === "youtu.be") vid = u.pathname.slice(1).split("/")[0];
      else if (u.searchParams.get("v")) vid = u.searchParams.get("v");
      else if (u.pathname.startsWith("/shorts/")) vid = u.pathname.slice(8).split("/")[0];
      if (/^[A-Za-z0-9_-]{11}$/.test(vid)) {
        return {
          url: clean,
          label: "YouTube-Video",
          embedUrl: `https://www.youtube-nocookie.com/embed/${vid}`,
          kind: "youtube"
        };
      }
    }
    if (h === "open.spotify.com") {
      const m = /^\/(?:intl-[a-z-]+\/)?(track|album|playlist|episode)\/([A-Za-z0-9]+)/.exec(u.pathname);
      if (m) {
        return {
          url: clean,
          label: "Spotify-Titel",
          embedUrl: `https://open.spotify.com/embed/${m[1]}/${m[2]}`,
          kind: "spotify"
        };
      }
    }
    return { url: clean, label: h, embedUrl: "", kind: "link" };
  } catch {
    return null;
  }
}
