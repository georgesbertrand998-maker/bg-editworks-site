import { SiteExperience } from "../../site-experience";
import { pageMetadata } from "../../seo";
export const metadata = pageMetadata("/portfolio", "Portfolio de montage vidéo & motion design | BG EDITWORKS", "Exemples de montages, formats courts, films produit et animations réalisés par Bertrand Georges, avec le détail du travail fourni sur chaque projet.", { fr: "/portfolio", en: "/en/portfolio", de: "/de/portfolio" });
export default function PortfolioPage() { return <SiteExperience page="portfolio" />; }
