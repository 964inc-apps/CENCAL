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

async function request(path, init = {}, env = {}) {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${path}-${Math.random()}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(
    new Request(`http://localhost${path}`, init),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) }, ...env },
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

test("renders unique estimate, service, local, and resource routes", async () => {
  const expectations = [
    ["/estimate", /Start your estimate/i, /Request a Collision Repair Estimate/],
    ["/services/collision-repair", /Complete collision service/i, /Collision Repair in Patterson/],
    ["/services/paint-refinishing", /Paint (?:&|&amp;) color matching/i, /Automotive Paint Refinishing/],
    ["/service-areas", /Verified shop location/i, /Patterson Collision Repair Service Area/],
    ["/collision-repair/patterson-ca", /Local repair information/i, /Collision Repair in Patterson/],
    ["/resources", /Helpful repair guidance/i, /Collision Repair Resources/],
  ];
  for (const [path, bodyPattern, titlePattern] of expectations) {
    const response = await render(path);
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert.match(html, bodyPattern, path);
    assert.match(html, titlePattern, path);
    assert.match(html, /rel="canonical"/, path);
    assert.match(html, /property="og:title"/, path);
    assert.match(html, /application\/ld\+json/, path);
  }
});

test("sitemap includes public search routes and excludes private APIs", async () => {
  const response = await request("/sitemap.xml");
  assert.equal(response.status, 200);
  const xml = await response.text();
  assert.match(xml, /\/estimate<\/loc>/);
  assert.match(xml, /\/services\/insurance-claims<\/loc>/);
  assert.match(xml, /\/collision-repair\/patterson-ca<\/loc>/);
  assert.doesNotMatch(xml, /\/api\//);

  const robots = await request("/robots.txt");
  assert.match(await robots.text(), /Disallow: \/api\//);
});
