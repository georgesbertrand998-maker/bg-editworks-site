import type { Metadata } from "next";

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = new URL(path, "https://bgeditworks.fr").href;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", locale: "fr_FR", siteName: "BG EDITWORKS", title, description, url, images: [{ url: "https://bgeditworks.fr/og-image.jpg", width: 1200, height: 630, alt: "BG EDITWORKS, montage vidéo et motion design" }] },
    twitter: { card: "summary_large_image", title, description, images: ["https://bgeditworks.fr/og-image.jpg"] },
  };
}
