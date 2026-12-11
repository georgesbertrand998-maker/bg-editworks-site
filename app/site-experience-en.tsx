"use client";

import { useEffect, useRef, useState } from "react";
import { type PageKeyEn, PageIntroEn, ProcessFaqEn, ServicesFaqEn, QUOTE_MAILTO } from "./page-content-en";

const services = [
  { n: "01", title: "Video editing", tool: "Premiere Pro", image: "/process-ajustements.webp", position: "center", text: "Interviews, filmed podcasts, brand content, YouTube and social media formats: precise, well-paced editing designed for your audience." },
  { n: "02", title: "Motion design", tool: "After Effects", image: "/process-creation.webp", position: "center", text: "Titles, graphic packages, animated logos and custom transitions to give your content a strong identity." },
  { n: "03", title: "2D animation", tool: "Design in motion", image: "/process-echange.webp", position: "center 42%", text: "Clear, modern animations to explain, promote or tell your story with impact." },
  { n: "04", title: "3D animation", tool: "Blender", image: "/arvelle-affiche.jpg", position: "center", text: "Logos, text and simple objects animated in 3D, modelled and lit in Blender from a precise brief, for a premium presentation." },
  { n: "05", title: "Post-production", tool: "Picture · Sound · Export", image: "/process-cadrage.webp", position: "center", text: "Colour grading, audio clean-up, subtitles and exports optimised for every channel." },
];

const realisations = [
  { id: "showreel", type: "SHOWREEL · ANIMATED LOGOS", title: "Six animated identities", image: "/miniature-showreel.webp" },
  { id: "totem-solaire", type: "EVENT · ELECTRONIC MUSIC", title: "TOTEM SOLAIRE", image: "/miniature-totem-solaire.webp" },
  { id: "arvelle", type: "3D PRODUCT FILM · DEMO", title: "ARVELLE", image: "/miniature-arvelle.webp" },
  { id: "maison-aurele", type: "FINE-DINING FILM · DEMO", title: "Maison Aurèle", image: "/miniature-maison-aurele.webp" },
  { id: "sherbrooke", type: "VERTICAL REEL · COMMISSION", title: "Sherbrooke Station Christmas Market", image: "/miniature-sherbrooke.webp" },
  { id: "oop-cafes", type: "BRAND FILM · FREE TRIAL", title: "OOP’ Cafés de spécialité", image: "/miniature-oop-cafes.webp", alt: "Brand film for OOP’ specialty coffee" },
  { id: "lysandre-fils", type: "VERTICAL REEL · DEMO", title: "Lysandre & Fils", image: "/miniature-lysandre-fils.webp" },
  { id: "forge", type: "SPORTS REEL · DEMO", title: "FORGE", image: "/miniature-forge.webp", alt: "FORGE sports reel, a transitions showcase" },
];

const animationNotes = [
  ["Geometric", "A circle, a square and an arc gradually combine to form the logo."],
  ["Glitch", "Digital distortion, sweeps and light lines bring a digital energy."],
  ["Cartoon", "Colourful letters, a sunburst background and sparkles set an illustrated, lively tone."],
  ["Ink", "An ink blot reveals the logo on a textured paper surface."],
  ["Cinematic", "An embossed logo, depth and light halos create a premium presentation."],
  ["Prestige", "A golden frame, a metallic logo and particles make for an elegant finish."],
];

const steps = [
  ["01", "Brief", "You share your goal, your references and your files."],
  ["02", "Scope", "The requirements, schedule and deliverables are set out in a quote."],
  ["03", "Creation", "The edit and the animations take shape, within the timeframe agreed in the quote according to the length and complexity of the project."],
  ["04", "Revisions", "Revisions according to the terms set out in the quote."],
  ["05", "Delivery", "You receive the final files, optimised for where they will be published."],
];

const packagesByAudience = {
  personal: [
    { name: "Premium personal edit", price: "€480", description: "To turn your personal videos into a clean, well-paced film that’s a pleasure to share.", details: ["Brief and scoping of your needs", "Up to 30 min of footage", "Edit of up to 3 min delivered", "Cuts, pacing and understated transitions", "Simple titles", "Basic picture and sound correction", "1 export format", "Revisions as set out in the quote"] },
    { name: "Creator & social media", price: "€690", featured: true, description: "For YouTube, Instagram, TikTok or a personal presentation with more impact.", details: ["Up to 45 min of footage", "Edit of up to 5 min delivered", "Dynamic pacing and storytelling", "Simple animated titles", "Simple subtitles", "Picture and sound treatment", "1 additional format version", "Revisions as set out in the quote"] },
    { name: "Keepsake / event film", price: "€950", description: "To tell the story of a birthday, a trip, a ceremony or an event from your own footage.", details: ["Up to 90 min of footage", "Edit of up to 10 min delivered", "Narrative structure", "Music and titles", "Suitable transitions and graphics", "Picture and sound harmonisation", "1 export format", "Digital delivery"] },
  ],
  business: [
    { name: "Professional edit", price: "€650", description: "For an interview, a presentation, a brand video or editorial content.", details: ["Professional brief and scoping", "Up to 45 min of footage", "Edit of up to 3 min delivered", "Your visual identity applied", "Titles and transitions", "Picture and sound treatment", "1 export format", "Usage rights set out in the quote"] },
    { name: "Edit + Motion", price: "€890", featured: true, description: "For a brand video enhanced with animated titles and a consistent graphic package.", details: ["Up to 60 min of footage", "Edit of up to 5 min delivered", "Titles and graphics in After Effects", "Up to 5 motion design elements", "Simple subtitles", "Enhanced picture and sound treatment", "2 export formats", "Revisions as set out in the quote"] },
    { name: "Multi-format campaign", price: "€1,450", description: "For a campaign, a launch or a series of content adapted for several channels.", details: ["Up to 90 min of footage", "1 main edit of up to 8 min", "Up to 3 short versions", "Custom motion design", "Advanced colour grading and audio treatment", "Multi-platform exports", "Organised deliverables", "Schedule and rights set out in the quote"] },
  ],
};

const professionalOptions = [
  ["Additional format version", "€95", "per extra format · vertical, square or horizontal"],
  ["Brand graphics", "€180", "titles, colours and graphic elements from your identity"],
  ["Multi-platform export", "included", "delivery adapted to the channels set out in the quote"],
  ["Priority delivery", "+35%", "shorter turnaround, subject to availability"],
];

const options = [
  ["Hourly editing", "€40", "all-inclusive · 2-hour minimum"],
  ["5-hour pack", "€190", "prepaid · 5% discount · valid for 3 months"],
  ["10-hour pack", "€360", "prepaid · 10% discount · valid for 3 months"],
  ["Additional footage", "€120", "per 30-minute block"],
  ["Subtitles", "€90", "up to 5 min"],
  ["Additional format", "€95", "vertical, square or horizontal"],
  ["Thumbnail / cover image", "€75", "1 design"],
  ["Advanced colour grading", "€190", "harmonisation and a stronger look"],
  ["Advanced audio clean-up", "€140", "depending on source quality"],
  ["Additional motion design", "€260", "simple graphic module"],
  ["Custom 2D animation", "€420", "short sequence"],
  ["Basic 3D animation", "€450", "precise brief · one version delivered · logo, text or simple object"],
  ["Source file handover", "€180", "if technically possible and agreed in advance"],
  ["Priority delivery", "+35%", "shorter turnaround, subject to availability"],
];

const frenchEquivalent: Record<string, string> = { home: "/", services: "/services", pricing: "/offres", options: "/options", portfolio: "/portfolio", process: "/methode" };
const germanEquivalent: Record<string, string> = { home: "/de", services: "/de/leistungen", pricing: "/de/preise", options: "/de/optionen", portfolio: "/de/portfolio", process: "/de/ablauf" };

export function SiteExperienceEn({ page }: { page?: PageKeyEn } = {}) {
  const home = !page;
  const show = (name: PageKeyEn) => home || page === name;
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [audience, setAudience] = useState<keyof typeof packagesByAudience>("business");
  useEffect(() => {
    const items = document.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver(entries => entries.forEach(e => e.isIntersecting && e.target.classList.add("is-visible")), { threshold: .12 });
    items.forEach(item => observer.observe(item));
    return () => observer.disconnect();
  }, [page, audience]);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape" && menuOpen) { setMenuOpen(false); menuButton.current?.focus(); } };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);
  const OptionHeading = page === "options" ? "h2" : "h3";
  const close = () => setMenuOpen(false);
  return <main lang="en" className={page ? `page-${page}` : undefined}>
    <header className="nav-shell">
      <a className="brand" href="/en" aria-label="BG Editworks, home"><span>BG</span><b>EDITWORKS</b></a>
      <button ref={menuButton} className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="main-navigation" aria-label={menuOpen ? "Close the menu" : "Open the menu"}><i/><i/></button>
      <nav id="main-navigation" className={menuOpen ? "open" : ""} aria-label="Main navigation">
        <a onClick={close} href="/en/services">Services</a><a onClick={close} href="/en/pricing">Rates</a><a onClick={close} href="/en/options">Add-ons</a><a onClick={close} href="/en/portfolio">Portfolio</a><a onClick={close} href="/en/process">Process</a><a onClick={close} href="/en/about">About</a>
        <a onClick={close} href={frenchEquivalent[page ?? "home"]} hrefLang="fr" lang="fr" aria-label="Version française">FR</a><a onClick={close} href={germanEquivalent[page ?? "home"]} hrefLang="de" lang="de" aria-label="Deutsche Version">DE</a><a onClick={close} className="nav-cta" href={QUOTE_MAILTO}>Request a quote</a>
      </nav>
    </header>

    {home ? <>
    <section className="hero" id="top">
      <div className="hero-scene" aria-hidden="true"><div className="smoke smoke-a"/><div className="smoke smoke-b"/><div className="camera"><span className="reel reel-a"/><span className="reel reel-b"/><span className="camera-body"/><span className="lens"/><span className="tripod"/></div><div className="scanline"/></div>
      <div className="hero-copy">
        <h1 className="eyebrow"><span/> Freelance video editor &amp; motion designer</h1>
        <p className="hero-title">GIVE YOUR <em>FOOTAGE</em><br/>SOME RHYTHM.</p>
        <p className="hero-lead">Video editing, motion design, 2D and 3D animation to turn your footage into content that grabs attention.</p>
      <div className="hero-actions"><a className="button button-primary" href="/en/pricing">See the rates <span>↘</span></a><a className="button button-ghost" href={QUOTE_MAILTO}>Request a quote</a></div>
      </div>
      <div className="hero-index" aria-hidden="true">PLAY <span>00:01:24</span></div>
      <a className="scroll" href="#services"><span/> SCROLL</a>
    </section>

    <section className="statement" data-reveal><p>ONE IDEA. YOUR FOOTAGE.</p><h2>A STORY THAT<br/><em>STAYS WITH YOU.</em></h2><p className="statement-note">Every cut, every movement and every silence serves a purpose.</p></section>
    </> : <PageIntroEn page={page!} />}

    {show("services") && <section className="section services" id="services">
      <div className="section-heading" data-reveal><p className="kicker">01 — EXPERTISE</p><h2>Every angle<br/>of your <em>footage.</em></h2></div>
      <div className="service-list">{services.map((service) => <article key={service.n} className="service" data-reveal><div className="service-image" style={{ backgroundImage: `url(${service.image})`, backgroundPosition: service.position }} aria-hidden="true"><span>{service.n}</span></div><div className="service-title"><p>{service.tool}</p><h3>{service.title}</h3></div><p className="service-text">{service.text}</p><span className="service-arrow">↗</span></article>)}</div>
      {home && <a className="text-link" href="/en/services">All editing services <span>→</span></a>}
    </section>}

    {(show("pricing") || show("options")) && <section className="section pricing" id="rates">
      {show("pricing") && <>
      <div className="section-heading split" id="packages" data-reveal><div><p className="kicker">02 — PACKAGES & RATES</p><h2>Choose your<br/><em>profile.</em></h2></div><p>Individual or business: select your profile to see the relevant services. All amounts are starting prices, confirmed by a quote. No VAT is added (French VAT franchise scheme): TVA non applicable, art. 293 B du CGI.</p></div>
      <div className="audience-switch" role="tablist" aria-label="Choose your client type" data-reveal>
        <button role="tab" aria-selected={audience === "business"} className={audience === "business" ? "active" : ""} onClick={() => setAudience("business")}><span>01</span> I represent a business</button>
        <button role="tab" aria-selected={audience === "personal"} className={audience === "personal" ? "active" : ""} onClick={() => setAudience("personal")}><span>02</span> I am an individual</button>
      </div>
      <div className="audience-summary" data-reveal><p>{audience === "personal" ? "Personal videos, creators, social media, keepsakes and events — edited from your own footage." : "Interviews, brand videos, editorial content, campaigns and multi-format versions — within a professional production framework."}</p><a href="/en/options">See the add-ons <span>→</span></a></div>
      <div className={`price-grid ${audience}`}>
        {packagesByAudience[audience].map((item) => <article className={item.featured ? "featured" : ""} data-reveal key={`${audience}-${item.name}`}><p className="price-tag">{item.name}</p><h3><small>FROM</small> {item.price}</h3><p>{item.description}</p><ul>{item.details.map(detail => <li key={detail}>{detail}</li>)}</ul><a href={QUOTE_MAILTO}>Request a quote <span>→</span></a></article>)}
      </div>
      <section className="time-offers" aria-labelledby="time-offers-title">
        <div className="option-intro"><h3 id="time-offers-title">Editing by the half-day or full day</h3><p>For individuals and businesses alike: book a time slot dedicated to editing your videos.</p></div>
        <div className="time-offers-grid">
          <article><h4>Half-day — €150</h4><p>4 hours of work dedicated to your project.</p></article>
          <article><h4>Full day — €280</h4><p>8 hours of work dedicated to your project.</p></article>
        </div>
        <p className="time-offers-terms">The scope of the work and the deliverables are agreed together before booking. Logging footage, editing, revisions and exports are counted against the booked time. These packages are an amount of working time, with no guarantee that the whole project will be finished within that slot. Any overrun requires your prior agreement and an additional quote.</p>
        <a className="button button-primary" href={QUOTE_MAILTO}>Request a quote</a>
      </section>
      <section className="time-offers podcast-offers" id="podcast" aria-labelledby="podcast-offers-title">
        <div className="option-intro"><p className="kicker">VIDEO PODCAST EDITING</p><h3 id="podcast-offers-title">Your filmed podcast, ready to publish</h3><p>For filmed podcasts and shows: a clean, well-paced episode for YouTube, plus vertical clips to promote each episode on YouTube Shorts, Instagram Reels and TikTok.</p></div>
        <div className="time-offers-grid">
          <article><h4>Episode — €250</h4><p>Up to 60 min of footage · 1 to 3 synchronised cameras · pauses and hesitations cut · sound cleaned up and levelled · intro and outro with your logo (supplied by you) · 1 horizontal 16:9 export.</p></article>
          <article><h4>Episode + 3 clips — €350</h4><p>The full episode, plus 3 subtitled vertical clips of 30 to 60 seconds, ready for social media.</p></article>
          <article><h4>Additional clip — €35</h4><p>A subtitled vertical clip of 30 to 60 seconds, taken from your episode.</p></article>
          <article><h4>Monthly podcast — €1,250 / month</h4><p>4 episodes and 12 clips per month · save €150/month compared with 4 “Episode + 3 clips” packages (€1,400).</p></article>
        </div>
        <p className="time-offers-terms">Beyond 60 min of footage, an additional quote is offered before any overrun. Extra finishing at add-on rates: thumbnail €75, advanced colour grading €190; animated chapter titles on quote. Monthly package: paid at the start of each period, no commitment, with the same tracking and carry-over rules as regular collaborations.</p>
        <a className="button button-primary" href={QUOTE_MAILTO}>Request a quote</a>
      </section>
      {audience === "business" && <section className="time-offers monthly-offers" aria-labelledby="monthly-offers-title">
        <div className="option-intro"><p className="kicker">REGULAR COLLABORATION · BUSINESSES</p><h3 id="monthly-offers-title">An editing partner for your regular content</h3><p>Book a number of days dedicated to your projects and benefit from a sliding-scale rate, a single point of contact and a schedule agreed in advance.</p></div>
        <div className="time-offers-grid monthly-offers-grid">
          {[
            { days: 4, hours: 32, price: "1,040", daily: 260, saving: 80, percent: "7.1", commitments: [{ months: 3, price: "1,020", daily: 255, saving: 100, percent: "8.9" }, { months: 6, price: "1,000", daily: 250, saving: 120, percent: "10.7" }] },
            { days: 8, hours: 64, price: "2,000", daily: 250, saving: 240, percent: "10.7", commitments: [{ months: 3, price: "1,960", daily: 245, saving: 280, percent: "12.5" }, { months: 6, price: "1,920", daily: 240, saving: 320, percent: "14.3" }] },
            { days: 12, hours: 96, price: "2,880", daily: 240, saving: 480, percent: "14.3", commitments: [{ months: 3, price: "2,820", daily: 235, saving: 540, percent: "16.1" }, { months: 6, price: "2,760", daily: 230, saving: 600, percent: "17.9" }] },
          ].map(offer => <article key={offer.days}><h4>{offer.days} days per month</h4><p>{offer.hours} hours of work reserved</p><strong className="monthly-price">€{offer.price} / month</strong><p>No commitment · i.e. €{offer.daily} per 8-hour day</p><p className="monthly-saving">Save €{offer.saving}/month · i.e. {offer.percent}%</p><div className="monthly-commitments" style={{ marginTop: 18, paddingTop: 14, borderTop: "1px solid rgba(255,255,255,.12)" }}>{offer.commitments.map(c => <p key={c.months} style={{ margin: "6px 0" }}><strong>{c.months}-month commitment: €{c.price} / month</strong><br/>i.e. €{c.daily} per day · save €{c.saving}/month ({c.percent}%)</p>)}</div></article>)}
        </div>
        <p className="time-offers-terms">Savings calculated against days booked individually at €280, for the same amount of work.</p>
        <p className="time-offers-terms"><strong>Payment and duration.</strong> The price is paid at the start of each monthly period, which begins on the date set in the quote, and reserves the stated number of hours. No commitment: renewal by mutual agreement. With a 3- or 6-month commitment: reduced rate and volume fixed for the whole term, invoiced each period; if you end it early, the termination takes effect at the end of the current period and you will be invoiced for the discount already received.</p>
        <p className="time-offers-terms"><strong>Included in the reserved time.</strong> Preparation and logging, editing, simple titles and graphics, basic picture and sound treatment, simple subtitles, revisions and exports, counted in quarter-hours. As a guide only, not contractual: 4 days, up to 8 short videos or 1 to 2 videos of 3 to 5 min; 8 days, up to 16 short videos or 3 to 4 videos of 3 to 5 min, plus 1 simple motion design element; 12 days, up to 24 short videos or 5 to 6 videos of 3 to 5 min, plus 2 simple motion design elements.</p>
        <p className="time-offers-terms"><strong>Not included, on quote.</strong> 3D animation (from €450), custom 2D animation (from €420), advanced motion design, paid assets (music, images, fonts), voice-over, translation, source file handover and priority delivery.</p>
        <p className="time-offers-terms"><strong>Tracking and unused hours.</strong> A summary of the time used and the time remaining is sent to you with each delivery and at the end of each period. Up to 25% of the volume (1, 2 or 3 days depending on the package) can be carried over to the following period only; beyond that, unused hours are lost and are not refunded. If a delay is caused by BG EDITWORKS, all hours are carried over; if the collaboration does not continue, they remain usable for one more month or are refunded. If your files or feedback arrive late, the unused reserved time follows the same carry-over rule. Any overrun requires your prior agreement and is invoiced at the hourly rate of your package.</p>
        <a className="button button-primary" href="mailto:bgeditworks@gmail.com?subject=Monthly%20collaboration">Let’s discuss a collaboration</a>
      </section>}
      {home && <a className="text-link" href="/en/pricing">See all rates <span>→</span></a>}
      </>}
      {show("options") && <>
      <div className="option-panel" id="options" data-reveal>
        <div className="option-intro"><p className="kicker">À LA CARTE ADD-ONS</p><OptionHeading>Complete your edit.</OptionHeading><p>Indicative prices added to the base package. Each add-on is confirmed in the quote before work begins. No VAT is added (French VAT franchise scheme): TVA non applicable, art. 293 B du CGI.</p></div>
        <div className="option-grid">{options.filter(([name]) => name !== "Priority delivery").map(([name, price, note]) => <article key={name}><div><h4>{name}</h4><p>{note}</p></div><strong><small>FROM</small>{price}</strong></article>)}</div>
        {(audience === "business" || page === "options") && <div className="professional-options" data-reveal><div className="option-intro"><p className="kicker">FOR BUSINESSES</p><OptionHeading>Business add-ons.</OptionHeading><p>Extras to publish your content across several channels and stay true to your brand identity.</p></div><div className="option-grid">{professionalOptions.map(([name, price, note]) => <article key={name}><div><h4>{name}</h4><p>{note}</p></div><strong><small>{price === "included" ? "IN THE PACKAGE" : "FROM"}</small>{price}</strong></article>)}</div></div>}
        {home && <a className="text-link" href="/en/options">All add-ons <span>→</span></a>}
      </div>
      </>}
      <p className="pricing-note" data-reveal><strong>Prices include everything.</strong> As a business under the French VAT franchise scheme, no VAT is added: the price shown is the price you pay. TVA non applicable, art. 293 B du CGI (VAT not applicable, art. 293 B of the French Tax Code). Work is carried out from files supplied by the client. BG EDITWORKS is an independent post-production studio and does not offer filming in these packages. Any music, font, image or paid asset that requires a licence is quoted separately.</p>
      {show("pricing") && <div className="conditions" data-reveal><p className="kicker">TERMS OF COLLABORATION</p><div><p><b>Quote before work begins.</b> The scope, schedule, deliverables and price are agreed before the work starts.</p><p><b>Precise brief.</b> For basic 3D animation, the client provides the reference, length, format, graphic elements and expected result before work begins. One version is delivered.</p><p><b>Defined revisions.</b> Any new version, change of direction or out-of-scope request is subject to an additional charge, once agreed.</p><p><b>Payment and rights.</b> The payment schedule, any deposits and the transfer of usage rights are set out in the quote.</p></div></div>}
    </section>}

    {show("portfolio") && <section className="section work" id="portfolio">
      <div className="section-heading split" data-reveal><div><p className="kicker">03 — SELECTED WORK</p><h2>Showreel<br/><em>BG EDITWORKS.</em></h2></div><p><strong>Portfolio in progress.</strong> Seven projects, including two for real brands: video editing, a brand film, a fine-dining film, vertical reels, motion design, 2D animation and a 3D product film. Demonstration projects made for fictional brands are labelled as such.</p></div>
      <ul className="realisation-grid" aria-label="Portfolio projects">{realisations.map(r => <li key={r.id} className="realisation"><a href={`#${r.id}`}><img src={r.image} alt={r.alt ?? ""} width={800} height={450} loading="lazy" /><p>{r.type}</p><span className="realisation-title">{r.title}</span></a></li>)}</ul>
      <article className="showreel-card" id="showreel" data-reveal><video className="showreel-video" controls preload="metadata" poster="/showreel-apercu.jpg" aria-label="BG EDITWORKS showreel: a compilation of demonstrations"><source src="/showreel.mp4" type="video/mp4"/>Your browser does not support video playback.</video><div className="showreel-copy"><p className="kicker">SHOWREEL · EDITING & ANIMATION</p><h3>Giving your footage rhythm.</h3><p>A compilation of six animated identities, edited and linked with a crossfade and a dedicated soundtrack.</p><div className="showreel-notes">{animationNotes.map(([title, text]) => <div key={title}><strong>{title}</strong><span>{text}</span></div>)}</div></div></article>
      <article className="showreel-card" id="totem-solaire" style={{ marginTop: 28 }} data-reveal><video className="showreel-video" controls preload="metadata" playsInline aria-label="TOTEM SOLAIRE event film" poster="/totem-solaire.jpg"><source src="/totem-solaire.mp4" type="video/mp4"/>Your browser does not support video playback.</video><div className="showreel-copy"><p className="kicker">EVENT FILM · ELECTRONIC MUSIC</p><h3>TOTEM SOLAIRE</h3><p>An audiovisual piece for an electronic music event, combining rhythmic editing, immersive atmospheres and visual branding.</p><div className="showreel-notes"><div><strong>Editing</strong><span>Shot selection and sequencing, a building atmosphere and pacing to the music.</span></div><div><strong>Transitions</strong><span>Distortions, zoom pushes and occasional shakes to emphasise the high points.</span></div><div><strong>Graphics</strong><span>BG EDITWORKS opening card, animated titles and integration of the TOTEM SOLAIRE logo.</span></div><div><strong>Colour</strong><span>Colour correction and grading: shots matched and a cinematic look with teal shadows and warm orange highlights.</span></div><div><strong>Finishing</strong><span>Edited and composited in 4K, with a version optimised for the web.</span></div></div><p>Horizontal format · 1 min 35 s</p></div></article>

      <article className="showreel-card" id="arvelle" style={{ marginTop: 28 }} data-reveal><video className="showreel-video" controls preload="metadata" playsInline aria-label="3D product film for the ARVELLE speaker" poster="/arvelle-affiche.jpg"><source src="/arvelle-film.mp4" type="video/mp4"/>Your browser does not support video playback.</video><div className="showreel-copy"><p className="kicker">DEMONSTRATION PROJECT · FICTIONAL BRAND · 3D PRODUCT FILM</p><h3>ARVELLE, premium speaker.</h3><p>A launch film with the codes of luxury for a high-end speaker: it emerges from the shadows, the camera orbits the product, close-ups linger on the materials, then the logo animates.</p><div className="showreel-notes"><div><strong>Branding</strong><span>ARVELLE identity created from scratch: a symbol of concentric waves and a golden sphere, a logotype and a 3D animated logo.</span></div><div><strong>3D modelling</strong><span>Product modelled in Blender from a single extruded profile, with diamond-cut chamfers, a black marble plinth and a matching remote control.</span></div><div><strong>Materials & lighting</strong><span>Shading: brushed, satin champagne aluminium, textured acoustic fabric, veined marble. Sculpted studio lighting: softbox at 45°, backlight, top strip light, black flag.</span></div><div><strong>Camera & animation</strong><span>Orbit with eased keyframes, macro shots, rack focus and depth of field.</span></div><div><strong>Rendering</strong><span>Rendered in Cycles at 4K 16-bit, denoised, AgX colour management.</span></div><div><strong>Editing & grading</strong><span>Edited in Premiere Pro, cuts timed to the bars of the music, smoothed fades to black, a fade to white into the logo, shot-by-shot Lumetri grading.</span></div><div><strong>Sound & finishing</strong><span>Music excerpt chosen and cut to the beat, loudness normalised for the web (−14 LUFS), 4K export and a version optimised for the website.</span></div></div><p>Horizontal format · 3840 × 2160 (4K) · 33 seconds<br/>Tools: Blender, Premiere Pro, Media Encoder · Music from Pixabay · Creation and post-production by BG EDITWORKS</p></div></article>
      <article className="showreel-card" id="maison-aurele" style={{ marginTop: 28 }} data-reveal><video className="showreel-video" controls preload="metadata" playsInline aria-label="Maison Aurèle fine-dining film: a starter then a dessert prepared in the kitchen" poster="/maison-aurele-affiche.jpg"><source src="/maison-aurele-film.mp4" type="video/mp4"/>Your browser does not support video playback.</video><div className="showreel-copy"><p className="kicker">DEMONSTRATION PROJECT · FICTIONAL BRAND · FINE-DINING FILM</p><h3>Maison Aurèle, fine dining.</h3><p>A mood film for a high-end restaurant: the preparation of a starter, a filled avocado, then of a dessert, a poached pear with edible flowers, followed in the order of the gestures, from raw produce to the finished plate. No voice-over: just the music, three lines in an elegant script and the house signature. Edited by a former chef with nearly twenty years in fine-dining kitchens: every gesture is shown at the right moment, the way it really happens in a kitchen.</p><div className="showreel-notes"><div><strong>Story & editing</strong><span>Shots chosen from a single chef to keep one character throughout, a two-course structure (starter then dessert), cuts timed to the chords of the music, varied shot lengths and a pause before the final plate.</span></div><div><strong>Slow motion</strong><span>4K footage shot at 50 frames per second, played at 50 % on a 25 fps timeline: every source frame becomes a frame of the film, with no interpolation and no stutter.</span></div><div><strong>Colour grading</strong><span>Lumetri grading in two passes. First a technical correction of every shot (exposure, white balance, contrast, highlights, blacks), checked on the scopes. Then a dark, warm look shared by the whole film, with measured saturation and a subtle vignette. Brightness differences between neighbouring shots were measured and smoothed so the cuts stay invisible.</span></div><div><strong>Framing & movement</strong><span>Reframing inside the 4K source to isolate the food, slow push-ins towards the plate on an S-curve (eased start and finish), an opening that lights up from black, and a light smoke overlay on the finished dessert.</span></div><div><strong>Animated titles</strong><span>Three lines in French, set in Monsieur La Doulaise, an elegant script typeface: a fade-in with a slight rise and unblur, a readable hold and an eased exit. End card: the name appears, a gold line opens beneath it, then everything leaves in a cascade on the last note.</span></div><div><strong>Sound & finishing</strong><span>Piano and strings music cut on its phrases, coda extended to end on a held note, volume automation, loudness normalised for the web (−14 LUFS, peak below −1 dBTP). 4K export and a version optimised for the website.</span></div></div><p>Horizontal format · 3840 × 2160 (4K), 1080p web version · 47 seconds<br/>Tools: Premiere Pro, Media Encoder · Footage from Pexels (Oğuzhan Kara, cottonbro studio) · Music by Universfield (Pixabay) · Editing and post-production by BG EDITWORKS</p></div></article>
      <article className="portfolio-video-card" id="sherbrooke" data-reveal><div className="portfolio-video-frame"><video controls preload="metadata" playsInline poster="/sherbrooke-apercu.jpg" aria-label="Reel for the Sherbrooke Station Christmas Market"><source src="/sherbrooke-reel.mp4" type="video/mp4"/>Your browser does not support video playback.</video></div><div className="portfolio-video-copy"><p className="kicker">CLIENT COMMISSION · SOCIAL FORMAT</p><h3>Sherbrooke Station Christmas Market.</h3><p>A reel made at the client’s request from their own footage, capturing the festive atmosphere of the market in a vertical format. The client was pleased with the result.</p><div className="showreel-notes"><div><strong>Editing & framing</strong><span>Selection of the highlights, a short re-edit and shot-by-shot reframing to vertical 9:16.</span></div><div><strong>Colour grading</strong><span>Shots matched, with contrast and colour work to support the Christmas atmosphere.</span></div><div><strong>Typography & graphics</strong><span>Animated titles created, dates and logo integrated, graphics in the event’s visual style.</span></div><div><strong>Pacing & sound</strong><span>Edit and transitions adapted to the music supplied.</span></div></div><p>Vertical format · 1080 × 1920 · about 15 seconds<br/>Footage and music supplied by the client · Post-production by BG EDITWORKS</p></div></article>
      <article className="portfolio-video-card is-square" id="oop-cafes" data-reveal><div className="portfolio-video-frame"><video controls preload="metadata" playsInline poster="/oop-cafes-affiche.jpg" aria-label="Brand film for OOP’ specialty coffee: coffee’s journey from farm to cup"><source src="/oop-cafes-film.mp4" type="video/mp4"/>Your browser does not support video playback.</video></div><div className="portfolio-video-copy"><p className="kicker">FREE TRIAL FOR A BRAND · BRAND FILM · SOCIAL FORMAT</p><h3>OOP’ specialty coffee, Brittany.</h3><p>A bean-to-cup story: farm, harvest, journey, roasting, brewing at home, tasting, ending on the Le Visionnaire bag. The brand’s own videos and photos are completed with royalty-free shots (farm, roasting, tasting) and tied together by a warm grade. Slow motion on the beans, slow camera push-ins, animated italic lines that carry the story: “For the time of a cup, travel back to its origin”. Logo redrawn and animated (the stroke, the drop), Latin American acoustic music, cuts timed to its rhythm.</p><p>Unlike the demo films in this portfolio, this one was edited for a real brand, from its own footage and logo.</p><p>Square format · 1080 × 1080 · 45 seconds<br/>Footage and logo supplied by the brand · Shots from Pexels and Mixkit · Music from Pixabay · Post-production by BG EDITWORKS</p></div></article>
      <article className="portfolio-video-card" id="lysandre-fils" data-reveal><div className="portfolio-video-frame"><video controls preload="metadata" playsInline poster="/lysandre-fils-affiche.jpg" aria-label="Fine jewellery advertising reel for Lysandre & Fils"><source src="/lysandre-fils-reel.mp4" type="video/mp4"/>Your browser does not support video playback.</video></div><div className="portfolio-video-copy"><p className="kicker">DEMONSTRATION PROJECT · FICTIONAL BRAND · SOCIAL FORMAT</p><h3>Lysandre &amp; Fils, fine jewellery.</h3><p>A 30-second advertising reel for a fictional jewellery house in Lausanne: a single ring, showcased as if on a rotating display, with a narrative that guides the eye all the way to the house’s contact details.</p><div className="showreel-notes"><div><strong>Editing & pacing</strong><span>Six long shots slowed down with optical-flow interpolation, crossfades and cuts timed to the attacks in the music.</span></div><div><strong>Grading & retouching</strong><span>Deep blacks, controlled highlights, rose gold preserved; the original maker’s engraving blurred with masks.</span></div><div><strong>Typography & narrative</strong><span>Animated text in Bodoni Moda synced to the music, placed within the social media safe zone, end card with contact details.</span></div><div><strong>Sound</strong><span>Piano and violin music, excerpt chosen to fade out on the end card, loudness normalised for the web.</span></div></div><p>Vertical format · 2160 × 3840 (4K) · 30 seconds<br/>Footage from Pexels (Quang Viet Nguyen) · Music from Mixkit · Post-production by BG EDITWORKS</p></div></article>
      <article className="portfolio-video-card" id="forge" data-reveal><div className="portfolio-video-frame"><video controls preload="metadata" playsInline poster="/forge-affiche.jpg" aria-label="FORGE sports reel: a rep counter climbing from 1 to infinity, driven by fourteen transitions"><source src="/forge-film.mp4" type="video/mp4"/>Your browser does not support video playback.</video></div><div className="portfolio-video-copy"><p className="kicker">DEMONSTRATION PROJECT · FICTIONAL BRAND · SPORTS REEL</p><h3>FORGE, Ultimate Challenge.</h3><p>The idea: a showcase for transitions. A gym reel lives on its energy, and that energy is won or lost at the moment one shot hands over to the next. Here, fourteen custom-built transitions, no two alike, are timed to the music down to the frame. Everything else was designed to serve them: a story, typography, a grade and sound design.</p><p>The story, “The Counter”: a rep count that climbs from 1 to 999 across the exercises, holds for a beat, then tips over into infinity. It opens on black with “ICI, ZÉRO EXCUSE.” (“No excuses here.”) typed out on a typewriter, one keystroke per letter, and closes on the FORGE signature and “ZÉRO EXCUSE.”</p><div className="showreel-notes"><div><strong>Transitions (the heart of the film)</strong><span>Fourteen transitions, each used only once: ghost trail, speed ramp, 180° spin with zoom, zoom dive with a ripple, fast slide, push into the face, vertical bounce, a pass through a weight plate, shake distortion, subject arriving in close-up, warped pull-back, background scrolling behind a locked subject, exit through the eye. A cut-out silhouette carves the next shot out of the backlight. On the drop, a hard cut and a camera shake, so the hit lands without tricks. Motion blur on every fast move, no black edges.</span></div><div><strong>Music sync</strong><span>Tempo measured (105 BPM) and hits located in the audio; cuts and shakes land on the beat, to within a frame. Breathing room before the drop, a pause before 999.</span></div><div><strong>Realistic effects</strong><span>At 999, a real filmed shower of sparks is composited into the shot. The words CHAQUE · RÉPÉTITION · COMPTE (every rep counts), the infinity sign and FORGE appear through a black-and-white inversion glitch with alternating blur.</span></div><div><strong>Typography & titles</strong><span>Anton in brushed steel, with depth and a drop shadow. An animated counter, full-screen words, a typewriter opening title and an end card: “ULTIMATE CHALLENGE” above FORGE, between two steel lines that open out from the centre.</span></div><div><strong>Cinematic grade</strong><span>First a technical correction of every shot, then a shared look: dense blacks, cool shadows. Differences between neighbouring shots were measured and smoothed out.</span></div><div><strong>Sound</strong><span>“Dark Engine” by Alex Kizenkov, cut to its phrases. Typewriter strikes letter by letter, impacts, whooshes and counter ticks placed to the frame. Loudness normalised for the web (−14 LUFS, peaks below −1 dBTP).</span></div></div><p>Vertical format · 1080 × 1920 · 69 seconds<br/>Footage from Mixkit · Music by Alex Kizenkov (Pixabay) · Filmed sparks from PremiumBeat · Editing and post-production by BG EDITWORKS</p></div></article>
      {home && <a className="text-link" href="/en/portfolio">See the full portfolio <span>→</span></a>}
    </section>}

    {show("process") && <section className="section process" id="process">
      <div className="section-heading" data-reveal><p className="kicker">04 — PROCESS</p><h2>Simple. Clear.<br/><em>Under control.</em></h2></div>
      <div className="steps">{steps.map(step => <article key={step[0]} data-reveal><span>{step[0]}</span><h3>{step[1]}</h3><p>{step[2]}</p></article>)}</div>
      {home && <a className="text-link" href="/en/process">How I work, in detail <span>→</span></a>}
    </section>}
    {page === "services" && <ServicesFaqEn />}
    {page === "process" && <ProcessFaqEn />}

    {home && <>
    <section className="studio" id="studio">
      <div className="studio-visual" aria-hidden="true"><div className="monitor"><span>BG</span><i/><i/><i/></div><div className="desk"/></div>
      <div className="studio-copy" data-reveal><p className="kicker">05 — THE STUDIO</p><h2>One person.<br/><em>One vision.</em></h2><p>BG EDITWORKS is an independent studio: your project is handled from start to finish by one person, with direct communication and constant care.</p><p>The flexibility of a freelancer, with a structured method and professional standards. Based in France, working remotely with clients in France and in all French-, English- and German-speaking countries.</p><a className="text-link" href="/en/about">MEET THE STUDIO <span>→</span></a></div>
    </section>

    <section className="section client-feedback" id="client-reviews" aria-labelledby="client-reviews-title">
      <p className="kicker">AFTER DELIVERY</p>
      <h2 id="client-reviews-title">YOUR PROJECT.<br/><em>YOUR FEEDBACK.</em></h2>
      <p>The result, the communication, what could be better: tell me about your experience with BG EDITWORKS.</p>
      <blockquote className="client-review" style={{margin:"28px 0 8px",padding:"26px 30px",maxWidth:760,border:"1px solid #ffffff20",borderLeft:"3px solid var(--red)",background:"#ffffff08"}}><p style={{margin:0,fontSize:18,lineHeight:1.7,color:"#ece9e6"}}>“The work was done quickly and done very well. Communication was smooth and the project was understood instantly. I am very satisfied with the service.”</p><div style={{marginTop:16,fontSize:12,letterSpacing:1,textTransform:"uppercase",color:"#a9a4a0"}}><b style={{color:"var(--red)"}}>BG EDITWORKS client</b> · Social media video editing · 5/5 satisfaction · Translated from French</div></blockquote>
      <blockquote className="client-review" id="review-oop-cafes" style={{margin:"20px 0 8px",padding:"26px 30px",maxWidth:760,border:"1px solid #ffffff20",borderLeft:"3px solid var(--red)",background:"#ffffff08"}}><p lang="fr" style={{margin:0,fontSize:18,lineHeight:1.7,color:"#ece9e6"}}>« Je trouve que c’est une très belle vidéo, surtout pour un premier essai. Il y a des éléments vraiment sympas, notamment les animations et les mouvements du logo. […] vous avez su rechercher et intégrer des images complémentaires de manière assez harmonieuse. […] Je pense qu’il y a un vrai potentiel et, si j’ai besoin de travailler sur de nouvelles vidéos à l’avenir, je ferai bien sûr appel à vous avec grand plaisir. Bravo pour votre travail et votre créativité. »</p><p style={{margin:"12px 0 0",fontSize:15,lineHeight:1.7,color:"#a9a4a0"}}>“I think it’s a really beautiful video, especially for a first trial. There are some really nice touches, notably the animations and the movements of the logo. […] you managed to find and blend in complementary footage quite harmoniously. […] I think there is real potential and, if I need to work on new videos in the future, I will of course be very happy to call on you. Well done on your work and your creativity.”</p><div style={{marginTop:16,fontSize:12,letterSpacing:1,textTransform:"uppercase",color:"#a9a4a0"}}><b style={{color:"var(--red)"}}>Carolina, OOP’ Cafés de spécialité</b> · Brand film for Instagram · Translated from French · <a href="/en/portfolio#oop-cafes" style={{color:"inherit"}}>Watch the film</a></div></blockquote>
      <a className="button button-primary" href="/feedback">Leave a review (form in French) <span aria-hidden="true">↗</span></a>
      <p className="feedback-disclosure">Your feedback can stay private. Nothing is published without your permission and a check that the work took place.</p>
    </section>
    </>}

    <section className="contact" id="contact">
      <p className="kicker" data-reveal>06 — CONTACT</p><h2 data-reveal>YOUR NEXT FILM<br/>STARTS <em>HERE.</em></h2>
      <div className="contact-row" data-reveal><div className="contact-details"><a className="phone" href="tel:+33614422782">+33 6 14 42 27 82 <span>↗</span></a><a className="email" href="mailto:bgeditworks@gmail.com">bgeditworks@gmail.com <span>↗</span></a></div><div className="contact-actions"><a className="button button-primary" href={QUOTE_MAILTO}>Request a quote</a><a className="button button-ghost" href="tel:+33614422782">Call the studio</a></div></div>
      <p className="contact-note">Remote collaboration · France and all French-, English- and German-speaking countries · in English, French and German</p>
    </section>

    <footer><a className="brand" href="/en"><span>BG</span><b>EDITWORKS</b></a><p>Independent post-production studio<br/>Editing · Motion design · 2D and 3D animation<br/><a href="mailto:bgeditworks@gmail.com">bgeditworks@gmail.com</a></p><div><a href="/en/services">Services</a><a href="/en/pricing">Rates</a><a href="/en/options">Add-ons</a><a href="/en/portfolio">Portfolio</a><a href="/en/process">Process</a><a href="/en/about">About</a><a href="/en#contact">Contact</a><a href={frenchEquivalent[page ?? "home"]} hrefLang="fr" lang="fr">Version française</a><a href={germanEquivalent[page ?? "home"]} hrefLang="de" lang="de">Deutsche Version</a><a href="/mentions-legales">Legal notice (in French)</a><a href="/conditions-de-vente">Terms of sale (in French)</a><a href="/politique-de-confidentialite">Privacy policy (in French)</a></div><small>© 2026 Bertrand Paul Emmanuel GEORGES EI — BG EDITWORKS</small></footer>
  </main>;
}
