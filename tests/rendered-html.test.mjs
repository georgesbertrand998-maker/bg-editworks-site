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

const englishPages = [
  { path: "/en", own: "Every cut, every movement", fr: "/" },
  { path: "/en/services", own: "Every angle", fr: "/services" },
  { path: "/en/pricing", own: "Choose your", fr: "/offres" },
  { path: "/en/options", own: "Complete your edit.", fr: "/options" },
  { path: "/en/portfolio", own: "Six animated identities", fr: "/portfolio" },
  { path: "/en/process", own: "Simple. Clear.", fr: "/methode" },
  { path: "/en/about", own: "My name is", fr: "/a-propos" },
];
const frenchLeftovers = ["Devis en ligne", "Voir les", "À PARTIR DE", "Ouvrir le menu", "Navigation principale", "Votre navigateur", "Retour au site", "TTC", "Demander un devis", "rushes", "Choisissez", "jours ouvrés", "en visio"];

for (const { path, own, fr } of englishPages) {
  test(`${path} is a complete English page`, async () => {
    const response = await render(path);
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.equal((html.match(/<h1[\s>]/g) ?? []).length, 1, "exactly one <h1>");
    assert.match(html, /<html[^>]*lang="en"/, "the document itself must be declared in English");
    assert.ok(html.includes(own), `missing own text: ${own}`);
    const canonical = html.match(/<link[^>]*rel="canonical"[^>]*>/)?.[0] ?? "";
    assert.ok(canonical.includes(`href="https://bgeditworks.fr${path}"`), `canonical: ${canonical}`);
    assert.match(html, /<link[^>]*(hrefLang|hreflang)="fr"[^>]*>/, "hreflang fr missing");
    assert.ok(!html.includes(`"fr-FR"`), "hreflang must target all French speakers, not only France");
    const visible = html.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<style[\s\S]*?<\/style>/g, "");
    for (const word of frenchLeftovers) assert.ok(!visible.includes(word), `${path} still contains French: ${word}`);
  });
  test(`${fr} links to its English version ${path}`, async () => {
    const html = await (await render(fr)).text();
    assert.ok(html.includes(`https://bgeditworks.fr${path}"`), `hreflang en on ${fr}`);
    assert.ok(html.includes(`href="${path}"`), `language link on ${fr}`);
    assert.match(html, /<html[^>]*lang="fr"/, `${fr} must stay declared in French`);
  });
}

function amounts(html, english) {
  const text = html.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " ").replace(/&nbsp;|\u00a0|\u202f/g, " ");
  const found = english
    ? [...text.matchAll(/€\s?(\d[\d,]*)/g)].map(m => m[1].replace(/,/g, ""))
    : [...text.matchAll(/(\d[\d ]*)\s?€/g)].map(m => m[1].replace(/ /g, ""));
  return [...new Set(found.map(n => n.replace(/^0+(?=\d)/, "")))].sort((a, b) => a - b);
}

test("English and French prices are identical", async () => {
  const fr = amounts(await (await render("/offres")).text() + await (await render("/options")).text(), false);
  const en = amounts(await (await render("/en/pricing")).text() + await (await render("/en/options")).text(), true);
  assert.ok(fr.length >= 30, `only ${fr.length} French amounts found`);
  assert.deepEqual(en, fr);
});

test("renders the branded not-found page", async () => {
  const response = await render("/page-inexistante");
  assert.equal(response.status, 404);
  assert.match(await response.text(), /hors champ/i);
});

test("unknown pages return a French 404 page", async () => {
  const response = await render("/page-qui-n-existe-pas");
  assert.equal(response.status, 404);
  const html = await response.text();
  assert.match(html, /<html[^>]*lang="fr"/);
  assert.ok(html.includes("hors champ"), "custom 404 content");
});

const germanPages = [
  { path: "/de", own: "Jeder Schnitt, jede Bewegung", fr: "/", en: "/en" },
  { path: "/de/leistungen", own: "Jeder Blickwinkel", fr: "/services", en: "/en/services" },
  { path: "/de/preise", own: "Wählen Sie", fr: "/offres", en: "/en/pricing" },
  { path: "/de/optionen", own: "Ergänzen Sie Ihren Schnitt.", fr: "/options", en: "/en/options" },
  { path: "/de/portfolio", own: "Sechs animierte Identitäten", fr: "/portfolio", en: "/en/portfolio" },
  { path: "/de/ablauf", own: "Einfach. Klar.", fr: "/methode", en: "/en/process" },
  { path: "/de/ueber-mich", own: "Ich heiße", fr: "/a-propos", en: "/en/about" },
];
const foreignLeftovers = [...frenchLeftovers, "Request a quote", "See the", "FROM", "Open the menu", "Main navigation", "Your browser", "Back to the site", "Choose your", "Nearly twenty", "über zwanzig", "mehr als zwanzig", "Sterne", "Michelin", "Videokonferenz", "Werktage"];

for (const { path, own, fr, en } of germanPages) {
  test(`${path} is a complete German page`, async () => {
    const response = await render(path);
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.equal((html.match(/<h1[\s>]/g) ?? []).length, 1, "exactly one <h1>");
    assert.match(html, /<html[^>]*lang="de"/, "the document itself must be declared in German");
    assert.ok(html.includes(own), `missing own text: ${own}`);
    const canonical = html.match(/<link[^>]*rel="canonical"[^>]*>/)?.[0] ?? "";
    assert.ok(canonical.includes(`href="https://bgeditworks.fr${path}"`), `canonical: ${canonical}`);
    for (const code of ["fr", "en", "de", "x-default"]) assert.match(html, new RegExp(`<link[^>]*(hrefLang|hreflang)="${code}"`), `hreflang ${code} on ${path}`);
    const visible = html.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<style[\s\S]*?<\/style>/g, "");
    for (const word of foreignLeftovers) assert.ok(!visible.includes(word), `${path} still contains foreign text: ${word}`);
  });
  test(`${fr} and ${en} link to the German version ${path}`, async () => {
    for (const other of [fr, en]) {
      const html = await (await render(other)).text();
      assert.ok(html.includes(`https://bgeditworks.fr${path}"`), `hreflang de on ${other}`);
      assert.ok(html.includes(`href="${path}"`), `language link on ${other}`);
    }
  });
}

function germanAmounts(html) {
  const text = html.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " ").replace(/&nbsp;| | /g, " ");
  return [...new Set([...text.matchAll(/(\d[\d.]*)\s*€/g)].map(m => m[1].replace(/\./g, "").replace(/^0+(?=\d)/, "")))].sort((a, b) => a - b);
}

test("German and French prices are identical", async () => {
  const fr = amounts(await (await render("/offres")).text() + await (await render("/options")).text(), false);
  const de = germanAmounts(await (await render("/de/preise")).text() + await (await render("/de/optionen")).text());
  assert.deepEqual(de, fr);
});

test("sitemap lists the German pages", async () => {
  const { readFile } = await import("node:fs/promises");
  const xml = await readFile(new URL("../public/sitemap.xml", import.meta.url), "utf8");
  for (const { path } of germanPages) assert.ok(xml.includes(`https://bgeditworks.fr${path}<`), path);
});

const maisonAurele = [
  { path: "/portfolio", title: "Maison Aurèle, table gastronomique.", grading: "Étalonnage", count: "Huit réalisations" },
  { path: "/en/portfolio", title: "Maison Aurèle, fine dining.", grading: "Colour grading", count: "Eight projects" },
  { path: "/de/portfolio", title: "Maison Aurèle, gehobene Küche.", grading: "Color Grading", count: "Acht Projekte" },
];

for (const { path, title, grading, count } of maisonAurele) {
  test(`${path} shows the Maison Aurèle film with its description`, async () => {
    const html = await (await render(path)).text();
    assert.ok(html.includes('href="#maison-aurele"'), "thumbnail links to the film");
    assert.ok(html.includes('src="/miniature-maison-aurele.webp"'), "thumbnail image");
    assert.match(html, /<article[^>]*id="maison-aurele"[\s\S]*?<source src="\/maison-aurele-film\.mp4"[\s\S]*?<\/article>/, "video inside its article");
    assert.ok(html.includes('poster="/maison-aurele-affiche.jpg"'), "poster");
    for (const text of [title, grading, count]) assert.ok(html.includes(text), `missing: ${text}`);
  });
}

test("Maison Aurèle assets exist and stay under the 25 MiB hosting limit", async () => {
  const { stat } = await import("node:fs/promises");
  for (const file of ["maison-aurele-film.mp4", "maison-aurele-affiche.jpg", "miniature-maison-aurele.webp"]) {
    const { size } = await stat(new URL(`../public/${file}`, import.meta.url));
    assert.ok(size > 0 && size < 25 * 1024 * 1024, `${file}: ${size}`);
  }
});

const oopCafes = [
  { path: "/portfolio", title: "OOP’ Cafés de spécialité, Bretagne.", caption: "Un récit du grain à la tasse", label: "ESSAI OFFERT", alt: "Film de marque pour OOP’ Cafés de spécialité" },
  { path: "/en/portfolio", title: "OOP’ specialty coffee, Brittany.", caption: "A bean-to-cup story", label: "FREE TRIAL", alt: "Brand film for OOP’ specialty coffee" },
  { path: "/de/portfolio", title: "OOP’ Spezialitätenkaffee, Bretagne.", caption: "Eine Geschichte von der Bohne bis zur Tasse", label: "KOSTENLOSER TEST", alt: "Markenfilm für OOP’ Spezialitätenkaffee" },
];

for (const { path, title, caption, alt, label } of oopCafes) {
  test(`${path} shows the OOP’ Cafés brand film with its description`, async () => {
    const html = await (await render(path)).text();
    assert.ok(html.includes('href="#oop-cafes"'), "thumbnail links to the film");
    assert.match(html, new RegExp(`<img src="/miniature-oop-cafes\\.webp" alt="${alt}"`), "thumbnail image with its alt text");
    assert.match(html, /<article[^>]*id="oop-cafes"[\s\S]*?<source src="\/oop-cafes-film\.mp4"[\s\S]*?<\/article>/, "video inside its article");
    assert.ok(html.includes('poster="/oop-cafes-affiche.jpg"'), "poster");
    for (const text of [title, caption, label]) assert.ok(html.includes(text), `missing: ${text}`);
  });
}

const oopQuote = "Bravo pour votre travail et votre créativité.";
for (const { path, translation } of [
  { path: "/", translation: null },
  { path: "/en", translation: "Well done on your work and your creativity." },
  { path: "/de", translation: "Bravo für Ihre Arbeit und Ihre Kreativität." },
]) {
  test(`${path} shows Carolina’s review in French${translation ? " with its translation" : ""}`, async () => {
    const html = await (await render(path)).text();
    assert.ok(html.includes(oopQuote), "original French quote");
    assert.ok(html.includes("Carolina, OOP’ Cafés de spécialité"), "attribution");
    assert.ok(html.includes("surtout pour un premier essai"), "quote keeps its context");
    assert.ok(html.includes("je ferai bien sûr appel à vous avec grand plaisir"), "satisfaction sentence");
    if (translation) {
      assert.ok(html.includes(translation), "translation");
      assert.match(html, /<p lang="fr"[^>]*>« Je trouve/, "French original marked lang=fr");
      assert.ok(/Translated from French|Aus dem Französischen übersetzt/.test(html.split("Carolina, OOP’")[1] ?? ""), "translation disclosed");
    }
  });
}

test("OOP’ Cafés assets exist and stay under the 25 MiB hosting limit", async () => {
  const { stat } = await import("node:fs/promises");
  for (const file of ["oop-cafes-film.mp4", "oop-cafes-affiche.jpg", "miniature-oop-cafes.webp"]) {
    const { size } = await stat(new URL(`../public/${file}`, import.meta.url));
    assert.ok(size > 0 && size < 25 * 1024 * 1024, `${file}: ${size}`);
  }
});

const atelierVernaz = [
  { path: "/portfolio", title: "Atelier Vernaz, ébénisterie &amp; agencement.", kind: "film d’entreprise", fictional: "Atelier Vernaz est une marque fictive" },
  { path: "/en/portfolio", title: "Atelier Vernaz, cabinetmaking &amp; fitted interiors.", kind: "a corporate film", fictional: "Atelier Vernaz is a fictional brand" },
  { path: "/de/portfolio", title: "Atelier Vernaz, Möbeltischlerei &amp; Innenausbau.", kind: "ein Unternehmensfilm", fictional: "Atelier Vernaz ist eine fiktive Marke" },
];

for (const { path, title, kind, fictional } of atelierVernaz) {
  test(`${path} shows the Atelier Vernaz film with its description`, async () => {
    const html = await (await render(path)).text();
    assert.ok(html.includes('href="#atelier-vernaz"'), "thumbnail links to the film");
    assert.ok(html.includes('src="/miniature-atelier-vernaz.webp"'), "thumbnail image");
    assert.match(html, /<article[^>]*id="atelier-vernaz"[\s\S]*?<source src="\/atelier-vernaz-film\.mp4"[\s\S]*?<\/article>/, "video inside its article");
    assert.ok(html.includes('poster="/atelier-vernaz-affiche.jpg"'), "poster");
    for (const text of [title, kind, fictional]) assert.ok(html.includes(text), `missing: ${text}`);
  });
}

test("Atelier Vernaz assets exist and stay under the 25 MiB hosting limit", async () => {
  const { stat } = await import("node:fs/promises");
  for (const file of ["atelier-vernaz-film.mp4", "atelier-vernaz-affiche.jpg", "miniature-atelier-vernaz.webp"]) {
    const { size } = await stat(new URL(`../public/${file}`, import.meta.url));
    assert.ok(size > 0 && size < 25 * 1024 * 1024, `${file}: ${size}`);
  }
});
