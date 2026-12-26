import { SITE_URL } from "@/lib/seo-utils";

const INDEXNOW_KEY = process.env.INDEXNOW_KEY || "bonbonflowers2026indexnow";

/**
 * Notifica de forma no bloqueante a IndexNow (Bing, Copilot, ChatGPT Search, Yandex, Seznam, Naver).
 */
export async function notifyIndexNow(urls: string[]): Promise<boolean> {
  const cleanUrls = urls
    .filter(Boolean)
    .map((u) => (u.startsWith("http") ? u : `${SITE_URL}${u.startsWith("/") ? "" : "/"}${u}`));

  if (cleanUrls.length === 0) return false;

  try {
    const host = new URL(SITE_URL).host;
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host,
        key: INDEXNOW_KEY,
        keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
        urlList: Array.from(new Set(cleanUrls)),
      }),
    });
    return res.ok || res.status === 202;
  } catch (err) {
    console.warn("IndexNow ping skipped:", err);
    return false;
  }
}
