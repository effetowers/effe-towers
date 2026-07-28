export function normalizeUrl(raw: string): string {
  const s = raw.trim();
  return /^https?:\/\//i.test(s) ? s : `https://${s}`;
}

export function parseJson(raw: string): unknown {
  const cleaned = raw.trim().replace(/^```(?:json)?\n?/i, "").replace(/\n?```$/i, "").trim();
  return JSON.parse(cleaned);
}

// Fetch raw HTML to extract social handles and company name
export async function fetchRawHtml(url: string): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { "User-Agent": "Mozilla/5.0 (compatible; Googlebot/2.1)" },
    });
    clearTimeout(timer);
    return await res.text();
  } catch {
    clearTimeout(timer);
    return "";
  }
}

export function extractSocialHandles(html: string): { linkedinSlug?: string; instagramHandle?: string } {
  const result: { linkedinSlug?: string; instagramHandle?: string } = {};
  const li = html.match(/linkedin\.com\/company\/([\w-]+)/i);
  if (li) result.linkedinSlug = li[1];
  const ig = html.match(/instagram\.com\/([\w._]+)/i);
  if (ig && !["p", "explore", "accounts", "stories"].includes(ig[1])) result.instagramHandle = ig[1];
  return result;
}

// Search Google's index via Jina search endpoint
export async function searchWithJina(query: string): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(`https://s.jina.ai/${encodeURIComponent(query)}`, {
      signal: controller.signal,
      headers: { Accept: "text/plain" },
    });
    clearTimeout(timer);
    return await res.text();
  } catch {
    clearTimeout(timer);
    return "";
  }
}

// Fetch clean readable text via Jina
export async function fetchWithJina(url: string): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  try {
    const res = await fetch(`https://r.jina.ai/${encodeURIComponent(url)}`, {
      signal: controller.signal,
      headers: { Accept: "text/plain" },
    });
    clearTimeout(timer);
    return await res.text();
  } catch {
    clearTimeout(timer);
    return "";
  }
}

// Fetch homepage + services + about, joined into one text blob (empty strings dropped)
export async function fetchSiteContent(url: string): Promise<string> {
  const base = new URL(url).origin;
  const [websiteRaw, servicesRaw, aboutRaw] = await Promise.all([
    fetchWithJina(url),
    fetchWithJina(`${base}/services`),
    fetchWithJina(`${base}/about`),
  ]);
  return [websiteRaw, servicesRaw, aboutRaw].filter((t) => t.trim().length > 100).join("\n\n---\n\n");
}
