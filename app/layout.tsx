import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BG EDITWORKS — Studio de post-production",
  description: "Montage vidéo, motion design, After Effects et animation 2D. Studio indépendant de post-production à distance.",
  applicationName: "BG EDITWORKS",
  creator: "BG EDITWORKS",
  keywords: ["montage vidéo", "motion design", "animation 2D", "post-production", "Premiere Pro", "After Effects"],
  icons: { icon: "/favicon.png", apple: "/favicon.png" },
  robots: { index: true, follow: true },
  verification: { google: "neip01GnJ1rdvgQg5532g5Dul3iBGOFiUPyZY0AY9f4" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "BG EDITWORKS",
    title: "BG EDITWORKS — Studio de post-production",
    description: "Montage vidéo, motion design et animation 2D pour entreprises, marques et créateurs.",
    images: [{ url: "https://bgeditworks.fr/og-image.jpg", width: 1200, height: 630, alt: "BG EDITWORKS, montage vidéo et motion design" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["https://bgeditworks.fr/og-image.jpg"],
    title: "BG EDITWORKS — Studio de post-production",
    description: "Montage vidéo, motion design et animation 2D à distance.",
  },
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
        { "@type": "Place", name: "Europe" },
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

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />{children}</body></html>;
}
