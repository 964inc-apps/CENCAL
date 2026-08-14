export async function GET(request: Request) {
  const origin = new URL(request.url).origin;
  const today = new Date().toISOString().slice(0, 10);
  const paths = [
    "",
    "/estimate",
    "/services",
    "/services/collision-repair",
    "/services/auto-body-repair",
    "/services/paint-refinishing",
    "/services/dent-panel-repair",
    "/services/insurance-claims",
    "/service-areas",
    "/collision-repair/patterson-ca",
    "/resources",
    "/privacy",
    "/accessibility",
  ];
  const urls = paths.map((path) => `<url><loc>${origin}${path}</loc><lastmod>${today}</lastmod></url>`).join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
