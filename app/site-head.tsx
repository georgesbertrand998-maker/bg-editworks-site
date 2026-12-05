import type { Metadata } from "next";

export const frenchMetadata: Metadata = {
  title: "BG EDITWORKS — Studio de post-production",
  description: "Montage vidéo, motion design, After Effects, animation 2D et 3D. Studio indépendant de post-production à distance.",
  applicationName: "BG EDITWORKS",
  creator: "BG EDITWORKS",
  keywords: ["montage vidéo", "motion design", "animation 2D", "animation 3D", "post-production", "Premiere Pro", "After Effects"],
  icons: { icon: "/favicon.png", apple: "/favicon.png" },
  robots: { index: true, follow: true },
  verification: { google: "neip01GnJ1rdvgQg5532g5Dul3iBGOFiUPyZY0AY9f4" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "BG EDITWORKS",
    title: "BG EDITWORKS — Studio de post-production",
    description: "Montage vidéo, motion design, animation 2D et 3D pour entreprises, marques et créateurs.",
    images: [{ url: "https://bgeditworks.fr/og-image.jpg", width: 1200, height: 630, alt: "BG EDITWORKS, montage vidéo et motion design" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["https://bgeditworks.fr/og-image.jpg"],
    title: "BG EDITWORKS — Studio de post-production",
    description: "Montage vidéo, motion design, animation 2D et 3D à distance.",
  },
};

export const englishMetadata: Metadata = {
  ...frenchMetadata,
  title: "BG EDITWORKS — Video editing and motion design studio",
  description: "Video editing, motion design, 2D and 3D animation. Independent post-production studio working remotely.",
  keywords: ["video editing", "video editor", "motion design", "2D animation", "3D animation", "post-production", "Premiere Pro", "After Effects"],
  openGraph: { ...frenchMetadata.openGraph, locale: "en_GB", title: "BG EDITWORKS — Video editing and motion design studio", description: "Video editing, motion design, 2D and 3D animation for businesses, brands and creators." },
  twitter: { ...frenchMetadata.twitter, title: "BG EDITWORKS — Video editing and motion design studio", description: "Remote video editing, motion design, 2D and 3D animation." },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": "https://bgeditworks.fr/#entreprise",
      name: "BG EDITWORKS",
      url: "https://bgeditworks.fr/",
      image: "https://bgeditworks.fr/og-image.jpg",
      email: "bgeditworks@gmail.com",
      description: "Studio indépendant de montage vidéo et de motion design : vidéos YouTube, Shorts, Reels, TikTok, podcasts vidéo, vidéos d’entreprise, sous-titrage, étalonnage, nettoyage audio et animation de logo.",
      founder: { "@id": "https://bgeditworks.fr/#bertrand" },
      sameAs: ["https://www.instagram.com/bgeditworks/", "https://www.tiktok.com/@bgeditworks", "https://www.youtube.com/@bgeditworks"],
      address: { "@type": "PostalAddress", addressLocality: "Cosne-Cours-sur-Loire", postalCode: "58200", addressRegion: "Bourgogne-Franche-Comté", addressCountry: "FR" },
      areaServed: [
        { "@type": "City", name: "Cosne-Cours-sur-Loire" },
        { "@type": "AdministrativeArea", name: "Nièvre" },
        { "@type": "AdministrativeArea", name: "Bourgogne-Franche-Comté" },
        { "@type": "Country", name: "France" },
        { "@type": "Place", name: "Pays francophones, anglophones et germanophones" },
      ],
      knowsLanguage: ["fr", "en", "de"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Prestations",
        itemListElement: ["Montage vidéo", "Montage de Shorts, Reels et TikTok", "Montage de podcast vidéo", "Motion design 2D", "Animation de logo 3D", "Sous-titrage", "Étalonnage", "Nettoyage audio"].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
      },
    },
    {
      "@type": "Person",
      "@id": "https://bgeditworks.fr/#bertrand",
      name: "Bertrand Georges",
      jobTitle: "Monteur vidéo et motion designer",
      url: "https://bgeditworks.fr/a-propos",
      worksFor: { "@id": "https://bgeditworks.fr/#entreprise" },
      sameAs: ["https://www.linkedin.com/in/bertrand-georges-1a3ab642b", "https://www.malt.fr/profile/bertrandgeorges1"],
      knowsAbout: ["Montage vidéo", "Motion design", "Adobe Premiere Pro", "Adobe After Effects", "Formats courts", "Étalonnage"],
    },
    { "@type": "WebSite", "@id": "https://bgeditworks.fr/#site", url: "https://bgeditworks.fr/", name: "BG EDITWORKS", inLanguage: "fr-FR", publisher: { "@id": "https://bgeditworks.fr/#entreprise" } },
  ],
};

const englishGraph = structuredData["@graph"].map((node) => {
  if (node["@type"] === "WebSite") return { ...node, "@id": "https://bgeditworks.fr/en#site", url: "https://bgeditworks.fr/en", inLanguage: "en" };
  if (node["@type"] === "Person") return { ...node, jobTitle: "Video editor and motion designer", url: "https://bgeditworks.fr/en/about" };
  if (node["@type"] === "ProfessionalService") return { ...node, description: "Independent video editing and motion design studio: YouTube videos, Shorts, Reels, TikTok, video podcasts, corporate videos, subtitles, colour grading, audio clean-up, 2D animation and 3D logo animation." };
  return node;
});

const germanGraph = structuredData["@graph"].map((node) => {
  if (node["@type"] === "WebSite") return { ...node, "@id": "https://bgeditworks.fr/de#site", url: "https://bgeditworks.fr/de", inLanguage: "de" };
  if (node["@type"] === "Person") return { ...node, jobTitle: "Videoeditor und Motion Designer", url: "https://bgeditworks.fr/de/ueber-mich" };
  if (node["@type"] === "ProfessionalService") return { ...node, description: "Unabhängiges Studio für Videoschnitt und Motion Design: YouTube-Videos, Shorts, Reels, TikTok, Videopodcasts, Unternehmensvideos, Untertitel, Farbkorrektur, Tonbearbeitung, 2D-Animation und 3D-Logoanimation." };
  return node;
});

export const germanMetadata: Metadata = {
  ...frenchMetadata,
  title: "BG EDITWORKS — Studio für Videoschnitt und Motion Design",
  description: "Videoschnitt, Motion Design, 2D- und 3D-Animation. Unabhängiges Postproduktionsstudio, das aus der Ferne arbeitet.",
  keywords: ["Videoschnitt", "Videoeditor", "Cutter", "Motion Design", "2D-Animation", "3D-Animation", "Postproduktion", "Premiere Pro", "After Effects"],
  openGraph: { ...frenchMetadata.openGraph, locale: "de_DE", title: "BG EDITWORKS — Studio für Videoschnitt und Motion Design", description: "Videoschnitt, Motion Design, 2D- und 3D-Animation für Unternehmen, Marken und Creator." },
  twitter: { ...frenchMetadata.twitter, title: "BG EDITWORKS — Studio für Videoschnitt und Motion Design", description: "Videoschnitt, Motion Design, 2D- und 3D-Animation aus der Ferne." },
};

export function StructuredData({ lang }: { lang: "fr" | "en" | "de" }) {
  const data = lang === "en" ? { ...structuredData, "@graph": englishGraph } : lang === "de" ? { ...structuredData, "@graph": germanGraph } : structuredData;
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
