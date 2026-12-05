import assert from "node:assert/strict";
import test from "node:test";

const workerUrl = new URL("../dist/server/index.js", import.meta.url);
workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
const { default: worker } = await import(workerUrl.href);

async function render(pathname) {
  return worker.fetch(
    new Request(`http://localhost${pathname}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

const routes = [
  ["/", "Chaque coupe, chaque mouvement"],
  ["/services", "de vos rushes à la publication"],
  ["/devis", "Construisez votre"],
  ["/conditions-de-vente", "Conditions de"],
  ["/mentions-legales", "Mentions"],
  ["/politique-de-confidentialite", "confidentialité"],
];

for (const [pathname, expectedText] of routes) {
  test(`renders ${pathname}`, async () => {
    const response = await render(pathname);
    assert.equal(response.status, 200);
    assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
    assert.match(await response.text(), new RegExp(expectedText, "i"));
  });
}

const dedicatedPages = [
  { path: "/", own: "Chaque coupe, chaque mouvement", absent: ["Questions fréquentes"] },
  { path: "/services", own: "Un regard complet", absent: ["Choisissez votre", "Showreel", "Simple. Clair.", "Un interlocuteur."] },
  { path: "/offres", own: "Choisissez votre", absent: ["Un regard complet", "Showreel", "Simple. Clair.", "Complétez votre montage."] },
  { path: "/options", own: "Complétez votre montage.", absent: ["Choisissez votre", "Un regard complet", "Showreel", "Simple. Clair."] },
  { path: "/portfolio", own: "Showreel", absent: ["Un regard complet", "Choisissez votre", "Simple. Clair."] },
  { path: "/methode", own: "Simple. Clair.", absent: ["Un regard complet", "Choisissez votre", "Showreel"] },
  { path: "/monteur-video-nievre", own: "Un monteur vidéo de la Nièvre, qui travaille à distance", absent: ["Un regard complet", "Choisissez votre", "Showreel", "Simple. Clair."] },
];

for (const { path, own, absent } of dedicatedPages) {
  test(`${path} has its own content, one H1 and its own canonical`, async () => {
    const response = await render(path);
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.equal((html.match(/<h1[\s>]/g) ?? []).length, 1, "exactly one <h1>");
    const canonical = html.match(/<link[^>]*rel="canonical"[^>]*>/)?.[0] ?? "";
    assert.ok(canonical.includes(`href="${new URL(path, "https://bgeditworks.fr").href}"`), `canonical of ${path}: ${canonical}`);
    assert.ok(html.includes(own), `missing own text: ${own}`);
    for (const text of absent) assert.ok(!html.includes(text), `${path} still contains another page's text: ${text}`);
  });
}

test("sitemap lists the Nièvre page", async () => {
  const { readFile } = await import("node:fs/promises");
  const xml = await readFile(new URL("../public/sitemap.xml", import.meta.url), "utf8");
  assert.match(xml, /https:\/\/bgeditworks\.fr\/monteur-video-nievre/);
});

test("renders the branded not-found page", async () => {
  const response = await render("/page-inexistante");
  assert.equal(response.status, 404);
  assert.match(await response.text(), /hors champ/i);
});
