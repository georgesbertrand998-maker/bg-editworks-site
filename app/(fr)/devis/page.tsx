import QuoteForm from "../../QuoteForm";
import { pageMetadata } from "../../seo";
export const metadata = pageMetadata("/devis", "Devis montage vidéo en ligne | BG EDITWORKS", "Estimez en ligne le prix de votre montage vidéo : formule, options, podcast ou collaboration mensuelle. Le devis définitif est confirmé avant tout démarrage.");

export default function DevisPage() {
  return <main className="quote-page"><header className="quote-nav"><a className="brand" href="/"><span>BG</span><b>EDITWORKS</b></a><a className="quote-back" href="/offres">← Retour aux offres</a></header><section><QuoteForm /></section></main>;
}
