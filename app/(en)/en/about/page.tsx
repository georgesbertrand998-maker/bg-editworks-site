import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "../../../seo";

export const metadata: Metadata = pageMetadata("/en/about", "Bertrand Georges, freelance video editor | BG EDITWORKS", "Nearly twenty years as a fine-dining cook and chef, now a video editor and motion designer. One point of contact, in English, French or German.", { fr: "/a-propos", en: "/en/about", de: "/de/ueber-mich" });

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

export default function StudioPageEn() {
  return <main lang="en" className="legal-page studio-page">
    <style>{css}</style>
    <header className="legal-nav">
      <Link className="brand" href="/en"><span>BG</span><b>EDITWORKS</b></Link>
      <span className="studio-nav-links"><a className="legal-back" href="/a-propos" hrefLang="fr" lang="fr">Version française</a> <a className="legal-back" href="/de/ueber-mich" hrefLang="de" lang="de">Deutsche Version</a> <Link className="legal-back" href="/en">← Back to the site</Link></span>
    </header>

    <section className="studio-wrap">
      <img className="studio-photo" src="/bertrand-georges.webp" alt="Bertrand, video editor and motion designer at BG EDITWORKS" width={560} height={560} />
      <div className="studio-text">
        <p className="kicker">THE STUDIO</p>
        <h1>My name is<br/><em>Bertrand.</em></h1>
        <p className="studio-hook">Nearly twenty years in fine-dining kitchens. Today, I edit your videos with the same high standards.</p>
        <p>There is no agency behind BG EDITWORKS: I edit every one of your videos myself, from the first conversation to delivery.</p>
        <p>Video editing is my second career, after nearly twenty years in fine-dining restaurants, first as a cook and then as a chef, in England, in Luxembourg and for 13 years in Germany, near Frankfurt. I have kept the rigour, the sense of timing and the attention to detail, which I now bring to your projects.</p>
        <p>I work in Premiere Pro and After Effects, and in Blender for 3D, remotely, for clients in France and in all French-, English- and German-speaking countries. You can talk to me in English, French or German.</p>
        <p>I hold the French professional certification “Monter des vidéos professionnelles et optimisées avec de l’animation 2D” (producing professional, optimised videos with 2D animation; RS7300, SKMG STUDIO, November 2026).</p>
        <p><strong>With me, you deal with one person.</strong> You talk to me directly, with no middleman, and every piece of feedback is taken into account.</p>
        <ul className="studio-list">
          <li>A clear quote before we start</li>
          <li>Written communication, so nothing gets lost</li>
          <li>Files delivered in the right formats for your channels</li>
        </ul>
        <blockquote className="studio-review">
          <p>“The work was done quickly and done very well. Communication was smooth and the project was understood instantly. I am very satisfied with the service.”</p>
          <div><b>Anonymous client · Canada</b> · Social media video editing · 5/5 · Translated from French</div>
        </blockquote>
        <div className="studio-cta">
          <a className="button button-primary" href="mailto:bgeditworks@gmail.com?subject=Quote%20request">Request a quote <span>↘</span></a>
          <a className="studio-link" href="tel:+33614422782">+33 6 14 42 27 82</a>
          <a className="studio-link" href="mailto:bgeditworks@gmail.com">bgeditworks@gmail.com</a>
        </div>
      </div>
    </section>
  </main>;
}
