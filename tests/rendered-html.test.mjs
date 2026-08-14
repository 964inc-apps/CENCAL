import assert from "node:assert/strict";
import test from "node:test";

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${path}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${path}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the CEN CAL landing page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /CEN CAL Collision/);
  assert.match(html, /Collision repair/);
  assert.match(html, /305 S First Street/);
  assert.match(html, /\(209\) 894-3889/);
  assert.match(html, /application\/ld\+json/);
  assert.match(html, /AutoBodyShop/);
  assert.doesNotMatch(html, /codex-preview|taking shape|lorem ipsum/i);
});

test("renders the requested legal pages", async () => {
  const [privacy, accessibility] = await Promise.all([
    render("/privacy"),
    render("/accessibility"),
  ]);
  assert.equal(privacy.status, 200);
  assert.equal(accessibility.status, 200);
  assert.match(await privacy.text(), /Privacy policy/i);
  assert.match(await accessibility.text(), /Accessibility/i);
});
