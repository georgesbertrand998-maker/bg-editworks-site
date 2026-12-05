import { pageMetadata } from "../seo";
import { SiteExperience } from "../site-experience";

export const metadata = pageMetadata("/", "Monteur vidéo freelance & motion designer | BG EDITWORKS", "Montage vidéo, Shorts, Reels, TikTok, podcasts et motion design par Bertrand Georges, monteur indépendant dans la Nièvre. Travail à distance, en français et en anglais.", { fr: "/", en: "/en" });

export default function Home() {
  return <SiteExperience />;
}
