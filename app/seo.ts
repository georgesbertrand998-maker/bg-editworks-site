import type { Metadata } from "next";

const SITE = "https://bgeditworks.fr";

/** fr/en: paths of the two language versions of the same page, for hreflang. */
export function pageMetadata(path: string, title: string, description: string, languages?: { fr: string; en: string }): Metadata {
  const url = new URL(path, SITE).href;
  const english = path === "/en" || path.startsWith("/en/");
  const alternates: Metadata["alternates"] = { canonical: url };
  if (languages) alternates.languages = { fr: new URL(languages.fr, SITE).href, en: new URL(languages.en, SITE).href, "x-default": new URL(languages.fr, SITE).href };
  return {
    title,
    description,
    alternates,
    openGraph: { type: "website", locale: english ? "en_GB" : "fr_FR", siteName: "BG EDITWORKS", title, description, url, images: [{ url: `${SITE}/og-image.jpg`, width: 1200, height: 630, alt: english ? "BG EDITWORKS, video editing and motion design" : "BG EDITWORKS, montage vidéo et motion design" }] },
    twitter: { card: "summary_large_image", title, description, images: [`${SITE}/og-image.jpg`] },
  };
}
