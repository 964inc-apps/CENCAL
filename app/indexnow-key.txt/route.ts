import { getSiteEnv } from "@/db/bindings";

export async function GET() {
  const siteEnv = await getSiteEnv();
  if (!siteEnv.INDEXNOW_KEY) return new Response("Not found", { status: 404 });
  return new Response(siteEnv.INDEXNOW_KEY, {
    headers: {
      "Cache-Control": "public, max-age=300",
      "Content-Type": "text/plain; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
