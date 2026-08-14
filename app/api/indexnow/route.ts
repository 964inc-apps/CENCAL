import { getSiteEnv } from "@/db/bindings";

export async function POST(request: Request) {
  const siteEnv = await getSiteEnv();
  const secret = siteEnv.INDEXNOW_WEBHOOK_SECRET;
  const key = siteEnv.INDEXNOW_KEY;
  if (!secret || !key || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ error: "Not authorized." }, { status: 401 });
  }

  const configuredOrigin = siteEnv.SITE_ORIGIN?.replace(/\/$/, "");
  const origin = configuredOrigin || new URL(request.url).origin;
  const body = await request.json().catch(() => null) as { urls?: unknown } | null;
  const rawUrls = Array.isArray(body?.urls) ? body.urls : [];
  const urls = rawUrls
    .filter((url): url is string => typeof url === "string")
    .slice(0, 100)
    .map((url) => new URL(url, origin))
    .filter((url) => url.origin === origin && !url.pathname.startsWith("/api/"))
    .map(String);
  if (!urls.length) return Response.json({ error: "Provide at least one public site URL." }, { status: 400 });

  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: new URL(origin).host, key, keyLocation: `${origin}/indexnow-key.txt`, urlList: urls }),
  });

  return Response.json({ accepted: response.ok, count: urls.length }, { status: response.ok ? 202 : 502 });
}
