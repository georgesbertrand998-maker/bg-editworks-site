import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "../../../seo";

export const metadata: Metadata = pageMetadata("/de/ueber-mich", "Bertrand Georges, freiberuflicher Videoeditor | BG EDITWORKS", "Fast zwanzig Jahre als Koch und Küchenchef in der gehobenen Gastronomie, heute Videoeditor und Motion Designer. Ein Ansprechpartner, auf Deutsch, Französisch oder Englisch.", { fr: "/a-propos", en: "/en/about", de: "/de/ueber-mich" });

const css = `
.studio-page{min-height:100vh;background:#0b0b0c;color:#ece9e6}
.studio-wrap{display:grid;grid-template-columns:minmax(260px,420px) 1fr;gap:56px;padding:64px 6vw 96px;max-width:1200px;margin:0 auto;align-items:start}
.studio-photo{width:100%;aspect-ratio:1/1;object-fit:cover;border:1px solid #ffffff20;display:block}
.studio-text h1{font-size:clamp(40px,6vw,76px);line-height:.95;margin:0 0 24px;text-transform:uppercase}
.studio-text h1 em{color:var(--red,#e5322d);font-style:italic}
.studio-hook{font-size:22px;line-height:1.5;color:#ece9e6;margin:0 0 30px;max-width:640px}
.studio-text p{font-size:17px;line-height:1.75;color:#d6d2ce;margin:0 0 18px}
.studio-list{padding:0;margin:26px 0;list-style:none}
.studio-list li{padding:12px 0;border-top:1px solid #ffffff14}
.studio-list li::before{content:"— ";color:var(--red,#e5322d)}
.studio-review{margin:28px 0 8px;padding:22px 26px;border:1px solid #ffffff20;border-left:3px solid var(--red,#e5322d);background:#ffffff08}
.studio-review p{margin:0;font-size:17px;color:#ece9e6}
.studio-review div{margin-top:12px;font-size:12px;letter-spacing:1px;text-transform:uppercase;color:#a9a4a0}
.studio-review b{color:var(--red,#e5322d)}
.studio-cta{display:flex;flex-wrap:wrap;gap:18px;align-items:center;margin-top:28px}
.studio-cta a.studio-link{color:#ece9e6}
@media (max-width:760px){.studio-wrap{grid-template-columns:1fr;gap:32px;padding:40px 16px 72px}}
`;

export default function StudioPageDe() {
  return <main lang="de" className="legal-page studio-page">
    <style>{css}</style>
    <header className="legal-nav">
      <Link className="brand" href="/de"><span>BG</span><b>EDITWORKS</b></Link>
      <span className="studio-nav-links"><a className="legal-back" href="/a-propos" hrefLang="fr" lang="fr">Français</a> <a className="legal-back" href="/en/about" hrefLang="en" lang="en">English</a> <Link className="legal-back" href="/de">← Zurück zur Website</Link></span>
    </header>

    <section className="studio-wrap">
      <img className="studio-photo" src="/bertrand-georges.webp" alt="Bertrand, Videoeditor und Motion Designer bei BG EDITWORKS" width={560} height={560} />
      <div className="studio-text">
        <p className="kicker">DAS STUDIO</p>
        <h1>Ich heiße<br/><em>Bertrand.</em></h1>
        <p className="studio-hook">Fast zwanzig Jahre in der gehobenen Küche. Heute schneide ich Ihre Videos mit demselben Anspruch.</p>
        <p>Hinter BG EDITWORKS steht keine Agentur: Ich schneide jedes Ihrer Videos selbst, vom ersten Gespräch bis zur Lieferung.</p>
        <p>Der Videoschnitt ist mein zweiter Beruf, nach fast zwanzig Jahren in der gehobenen Gastronomie, zuerst als Koch und dann als Küchenchef, in England, in Luxemburg und 13 Jahre lang in Deutschland, in der Nähe von Frankfurt. Geblieben sind mir die Genauigkeit, das Gespür für Timing und die Liebe zum Detail, die ich heute in Ihre Projekte einbringe.</p>
        <p>Ich arbeite mit Premiere Pro und After Effects, für 3D mit Blender, aus der Ferne für Kunden in Frankreich und in allen französisch-, englisch- und deutschsprachigen Ländern. Sie können mit mir Deutsch, Französisch oder Englisch sprechen.</p>
        <p>Ich besitze die französische Berufszertifizierung „Monter des vidéos professionnelles et optimisées avec de l’animation 2D“ (professionelle, optimierte Videos mit 2D-Animation schneiden; RS7300, SKMG STUDIO, November 2026).</p>
        <p><strong>Bei mir haben Sie einen einzigen Ansprechpartner.</strong> Sie sprechen direkt mit mir, ohne Vermittler, und jede Rückmeldung wird berücksichtigt.</p>
        <ul className="studio-list">
          <li>Ein klares Angebot vor dem Start</li>
          <li>Schriftliche Kommunikation, damit nichts verloren geht</li>
          <li>Dateien in den passenden Formaten für Ihre Kanäle</li>
        </ul>
        <blockquote className="studio-review">
          <p>„Die Arbeit wurde schnell und sehr gut erledigt. Die Kommunikation war reibungslos und das Projekt wurde sofort verstanden. Ich bin mit der Leistung sehr zufrieden.“</p>
          <div><b>Anonyme Kundin · Kanada</b> · Videoschnitt für soziale Netzwerke · 5/5 · Aus dem Französischen übersetzt</div>
        </blockquote>
        <div className="studio-cta">
          <a className="button button-primary" href="mailto:bgeditworks@gmail.com?subject=Angebotsanfrage">Angebot anfragen <span>↘</span></a>
          <a className="studio-link" href="tel:+33614422782">+33 6 14 42 27 82</a>
          <a className="studio-link" href="mailto:bgeditworks@gmail.com">bgeditworks@gmail.com</a>
        </div>
      </div>
    </section>
  </main>;
}
