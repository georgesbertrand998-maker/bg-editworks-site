"use client";

import { useEffect, useRef, useState } from "react";
import { type PageKeyDe, PageIntroDe, ProcessFaqDe, ServicesFaqDe, QUOTE_MAILTO_DE } from "./page-content-de";

const services = [
  { n: "01", title: "Videoschnitt", tool: "Premiere Pro", image: "/process-ajustements.webp", position: "center", text: "Interviews, gefilmte Podcasts, Markeninhalte, YouTube- und Social-Media-Formate: präziser Schnitt mit gutem Rhythmus, abgestimmt auf Ihr Publikum." },
  { n: "02", title: "Motion Design", tool: "After Effects", image: "/process-creation.webp", position: "center", text: "Titel, Grafikpakete, animierte Logos und individuelle Übergänge, die Ihren Inhalten eine starke Identität geben." },
  { n: "03", title: "2D-Animation", tool: "Animierte Grafik", image: "/process-echange.webp", position: "center 42%", text: "Klare, moderne Animationen, um zu erklären, zu bewerben oder Ihre Geschichte wirkungsvoll zu erzählen." },
  { n: "04", title: "3D-Animation", tool: "Blender", image: "/arvelle-affiche.jpg", position: "center", text: "Logos, Texte und einfache Objekte in 3D animiert, in Blender modelliert und ausgeleuchtet nach einem genauen Briefing, für eine hochwertige Präsentation." },
  { n: "05", title: "Postproduktion", tool: "Bild · Ton · Export", image: "/process-cadrage.webp", position: "center", text: "Farbkorrektur, Tonbearbeitung, Untertitel und Exporte, optimiert für jeden Kanal." },
];

const realisations = [
  { id: "showreel", type: "SHOWREEL · ANIMIERTE LOGOS", title: "Sechs animierte Identitäten", image: "/miniature-showreel.webp" },
  { id: "totem-solaire", type: "EVENT · ELEKTRONISCHE MUSIK", title: "TOTEM SOLAIRE", image: "/miniature-totem-solaire.webp" },
  { id: "arvelle", type: "3D-PRODUKTFILM · DEMO", title: "ARVELLE", image: "/miniature-arvelle.webp" },
  { id: "maison-aurele", type: "GASTRONOMIEFILM · DEMO", title: "Maison Aurèle", image: "/miniature-maison-aurele.webp" },
  { id: "sherbrooke", type: "HOCHFORMAT-REEL · AUFTRAG", title: "Weihnachtsmarkt am Bahnhof Sherbrooke", image: "/miniature-sherbrooke.webp" },
  { id: "oop-cafes", type: "MARKENFILM · KOSTENLOSER TEST", title: "OOP’ Cafés de spécialité", image: "/miniature-oop-cafes.webp", alt: "Markenfilm für OOP’ Spezialitätenkaffee" },
  { id: "lysandre-fils", type: "HOCHFORMAT-REEL · DEMO", title: "Lysandre & Fils", image: "/miniature-lysandre-fils.webp" },
];

const animationNotes = [
  ["Geometrisch", "Ein Kreis, ein Quadrat und ein Bogen fügen sich nach und nach zum Logo zusammen."],
  ["Glitch", "Digitale Verzerrungen, Wischeffekte und Lichtlinien sorgen für digitale Energie."],
  ["Cartoon", "Bunte Buchstaben, ein Strahlenhintergrund und Funken geben einen illustrierten, lebendigen Ton."],
  ["Tinte", "Ein Tintenfleck enthüllt das Logo auf einer strukturierten Papieroberfläche."],
  ["Kino", "Ein geprägtes Logo, Tiefe und Lichthöfe schaffen eine hochwertige Inszenierung."],
  ["Prestige", "Ein goldener Rahmen, ein metallisches Logo und Partikel sorgen für einen eleganten Abschluss."],
];

const steps = [
  ["01", "Briefing", "Sie teilen mir Ihr Ziel, Ihre Referenzen und Ihre Dateien mit."],
  ["02", "Rahmen", "Anforderungen, Zeitplan und Lieferumfang werden in einem Angebot festgehalten."],
  ["03", "Umsetzung", "Schnitt und Animationen entstehen im Zeitrahmen, der im Angebot je nach Länge und Komplexität des Projekts vereinbart wurde."],
  ["04", "Korrekturen", "Korrekturen gemäß den im Angebot festgelegten Bedingungen."],
  ["05", "Lieferung", "Sie erhalten die fertigen Dateien, optimiert für die Kanäle, auf denen sie erscheinen."],
];

const packagesByAudience = {
  personal: [
    { name: "Premium-Schnitt für Privatpersonen", price: "480 €", description: "Damit aus Ihren privaten Videos ein sauberer Film mit gutem Rhythmus wird, den man gerne teilt.", details: ["Briefing und Klärung Ihrer Wünsche", "Bis zu 30 Min. Rohmaterial", "Schnitt von bis zu 3 Min.", "Schnitte, Rhythmus und dezente Übergänge", "Einfache Titel", "Grundlegende Bild- und Tonkorrektur", "1 Exportformat", "Korrekturen gemäß Angebot"] },
    { name: "Creator & soziale Netzwerke", price: "690 €", featured: true, description: "Für YouTube, Instagram, TikTok oder eine persönliche Präsentation mit mehr Wirkung.", details: ["Bis zu 45 Min. Rohmaterial", "Schnitt von bis zu 5 Min.", "Dynamischer Rhythmus und Storytelling", "Einfache animierte Titel", "Einfache Untertitel", "Bild- und Tonbearbeitung", "1 zusätzliche Formatversion", "Korrekturen gemäß Angebot"] },
    { name: "Erinnerungs- / Eventfilm", price: "950 €", description: "Um einen Geburtstag, eine Reise, eine Feier oder ein Event aus Ihrem eigenen Material zu erzählen.", details: ["Bis zu 90 Min. Rohmaterial", "Schnitt von bis zu 10 Min.", "Erzählerische Struktur", "Musik und Titel", "Passende Übergänge und Grafiken", "Abgestimmtes Bild und abgestimmter Ton", "1 Exportformat", "Digitale Lieferung"] },
  ],
  business: [
    { name: "Professioneller Schnitt", price: "650 €", description: "Für ein Interview, eine Präsentation, ein Markenvideo oder redaktionelle Inhalte.", details: ["Briefing und Abstimmung des Projekts", "Bis zu 45 Min. Rohmaterial", "Schnitt von bis zu 3 Min.", "Umsetzung Ihrer visuellen Identität", "Titel und Übergänge", "Bild- und Tonbearbeitung", "1 Exportformat", "Nutzungsrechte gemäß Angebot"] },
    { name: "Schnitt + Motion", price: "890 €", featured: true, description: "Für ein Markenvideo mit animierten Titeln und einem stimmigen Grafikpaket.", details: ["Bis zu 60 Min. Rohmaterial", "Schnitt von bis zu 5 Min.", "Titel und Grafiken in After Effects", "Bis zu 5 Motion-Design-Elemente", "Einfache Untertitel", "Erweiterte Bild- und Tonbearbeitung", "2 Exportformate", "Korrekturen gemäß Angebot"] },
    { name: "Multiformat-Kampagne", price: "1.450 €", description: "Für eine Kampagne, einen Launch oder eine Inhaltsserie für mehrere Kanäle.", details: ["Bis zu 90 Min. Rohmaterial", "1 Hauptschnitt von bis zu 8 Min.", "Bis zu 3 Kurzversionen", "Individuelles Motion Design", "Erweiterte Farbkorrektur und Tonbearbeitung", "Exporte für mehrere Plattformen", "Strukturierte Übergabe der Dateien", "Zeitplan und Rechte gemäß Angebot"] },
  ],
};

const professionalOptions = [
  ["Zusätzliche Formatversion", "95 €", "pro weiterem Format · hoch, quadratisch oder quer"],
  ["Markengrafik", "180 €", "Titel, Farben und Grafikelemente aus Ihrer Identität"],
  ["Export für mehrere Plattformen", "inklusive", "Lieferung passend zu den im Angebot festgelegten Kanälen"],
  ["Express-Lieferung", "+35 %", "kürzere Bearbeitungszeit, je nach Verfügbarkeit"],
];

const options = [
  ["Schnitt pro Stunde", "40 €", "alles inklusive · mindestens 2 Stunden"],
  ["5-Stunden-Paket", "190 €", "vorausbezahlt · 5 % Rabatt · 3 Monate gültig"],
  ["10-Stunden-Paket", "360 €", "vorausbezahlt · 10 % Rabatt · 3 Monate gültig"],
  ["Zusätzliches Rohmaterial", "120 €", "je weitere 30 Minuten"],
  ["Untertitel", "90 €", "bis zu 5 Min."],
  ["Zusätzliches Format", "95 €", "hoch, quadratisch oder quer"],
  ["Vorschaubild / Titelbild", "75 €", "1 Entwurf"],
  ["Erweiterte Farbkorrektur", "190 €", "Angleichung der Einstellungen und eigener Look"],
  ["Erweiterte Tonbearbeitung", "140 €", "je nach Qualität der Quelle"],
  ["Zusätzliches Motion Design", "260 €", "einfaches Grafikmodul"],
  ["Individuelle 2D-Animation", "420 €", "kurze Sequenz"],
  ["3D-Animation Basis", "450 €", "genaues Briefing · eine gelieferte Version · Logo, Text oder einfaches Objekt"],
  ["Herausgabe der Projektdateien", "180 €", "wenn technisch möglich und vorab vereinbart"],
  ["Express-Lieferung", "+35 %", "kürzere Bearbeitungszeit, je nach Verfügbarkeit"],
];

const frenchEquivalent: Record<string, string> = { home: "/", services: "/services", pricing: "/offres", options: "/options", portfolio: "/portfolio", process: "/methode" };
const englishEquivalent: Record<string, string> = { home: "/en", services: "/en/services", pricing: "/en/pricing", options: "/en/options", portfolio: "/en/portfolio", process: "/en/process" };

export function SiteExperienceDe({ page }: { page?: PageKeyDe } = {}) {
  const home = !page;
  const show = (name: PageKeyDe) => home || page === name;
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
  const here = page ?? "home";
  return <main lang="de" className={page ? `page-${page}` : undefined}>
    <header className="nav-shell">
      <a className="brand" href="/de" aria-label="BG Editworks, Startseite"><span>BG</span><b>EDITWORKS</b></a>
      <button ref={menuButton} className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="hauptnavigation" aria-label={menuOpen ? "Menü schließen" : "Menü öffnen"}><i/><i/></button>
      <nav id="hauptnavigation" className={menuOpen ? "open" : ""} aria-label="Hauptnavigation">
        <a onClick={close} href="/de/leistungen">Leistungen</a><a onClick={close} href="/de/preise">Preise</a><a onClick={close} href="/de/optionen">Optionen</a><a onClick={close} href="/de/portfolio">Portfolio</a><a onClick={close} href="/de/ablauf">Ablauf</a><a onClick={close} href="/de/ueber-mich">Über mich</a>
        <a onClick={close} href={frenchEquivalent[here]} hrefLang="fr" lang="fr" aria-label="Version française">FR</a><a onClick={close} href={englishEquivalent[here]} hrefLang="en" lang="en" aria-label="English version">EN</a><a onClick={close} className="nav-cta" href={QUOTE_MAILTO_DE}>Angebot anfragen</a>
      </nav>
    </header>

    {home ? <>
    <section className="hero" id="top">
      <div className="hero-scene" aria-hidden="true"><div className="smoke smoke-a"/><div className="smoke smoke-b"/><div className="camera"><span className="reel reel-a"/><span className="reel reel-b"/><span className="camera-body"/><span className="lens"/><span className="tripod"/></div><div className="scanline"/></div>
      <div className="hero-copy">
        <h1 className="eyebrow"><span/> Freiberuflicher Videoeditor &amp; Motion Designer</h1>
        <p className="hero-title">BRINGEN SIE <em>RHYTHMUS</em><br/>IN IHRE BILDER.</p>
        <p className="hero-lead">Videoschnitt, Motion Design, 2D- und 3D-Animation, damit aus Ihrem Material Inhalte werden, die Aufmerksamkeit gewinnen.</p>
      <div className="hero-actions"><a className="button button-primary" href="/de/preise">Preise ansehen <span>↘</span></a><a className="button button-ghost" href={QUOTE_MAILTO_DE}>Angebot anfragen</a></div>
      </div>
      <div className="hero-index" aria-hidden="true">PLAY <span>00:01:24</span></div>
      <a className="scroll" href="#services"><span/> SCROLLEN</a>
    </section>

    <section className="statement" data-reveal><p>EINE IDEE. IHR MATERIAL.</p><h2>EINE GESCHICHTE, DIE<br/><em>IM KOPF BLEIBT.</em></h2><p className="statement-note">Jeder Schnitt, jede Bewegung und jede Stille hat eine Absicht.</p></section>
    </> : <PageIntroDe page={page!} />}

    {show("services") && <section className="section services" id="services">
      <div className="section-heading" data-reveal><p className="kicker">01 — KOMPETENZEN</p><h2>Jeder Blickwinkel<br/>auf Ihr <em>Material.</em></h2></div>
      <div className="service-list">{services.map((service) => <article key={service.n} className="service" data-reveal><div className="service-image" style={{ backgroundImage: `url(${service.image})`, backgroundPosition: service.position }} aria-hidden="true"><span>{service.n}</span></div><div className="service-title"><p>{service.tool}</p><h3>{service.title}</h3></div><p className="service-text">{service.text}</p><span className="service-arrow">↗</span></article>)}</div>
      {home && <a className="text-link" href="/de/leistungen">Alle Schnittleistungen <span>→</span></a>}
    </section>}

    {(show("pricing") || show("options")) && <section className="section pricing" id="preise">
      {show("pricing") && <>
      <div className="section-heading split" id="pakete" data-reveal><div><p className="kicker">02 — PAKETE & PREISE</p><h2>Wählen Sie<br/><em>Ihr Profil.</em></h2></div><p>Privatperson oder Unternehmen: Wählen Sie Ihr Profil, um die passenden Leistungen zu sehen. Alle Beträge sind Einstiegspreise und werden durch ein Angebot bestätigt. Es wird keine Umsatzsteuer berechnet (französische Kleinunternehmerregelung): TVA non applicable, art. 293 B du CGI.</p></div>
      <div className="audience-switch" role="tablist" aria-label="Wählen Sie Ihren Kundentyp" data-reveal>
        <button role="tab" aria-selected={audience === "business"} className={audience === "business" ? "active" : ""} onClick={() => setAudience("business")}><span>01</span> Ich vertrete ein Unternehmen</button>
        <button role="tab" aria-selected={audience === "personal"} className={audience === "personal" ? "active" : ""} onClick={() => setAudience("personal")}><span>02</span> Ich bin Privatperson</button>
      </div>
      <div className="audience-summary" data-reveal><p>{audience === "personal" ? "Private Videos, Creator, soziale Netzwerke, Erinnerungen und Events – geschnitten aus Ihrem eigenen Material." : "Interviews, Markenvideos, redaktionelle Inhalte, Kampagnen und Multiformat-Versionen – in einem professionellen Produktionsrahmen."}</p><a href="/de/optionen">Optionen ansehen <span>→</span></a></div>
      <div className={`price-grid ${audience}`}>
        {packagesByAudience[audience].map((item) => <article className={item.featured ? "featured" : ""} data-reveal key={`${audience}-${item.name}`}><p className="price-tag">{item.name}</p><h3><small>AB</small> {item.price}</h3><p>{item.description}</p><ul>{item.details.map(detail => <li key={detail}>{detail}</li>)}</ul><a href={QUOTE_MAILTO_DE}>Angebot anfragen <span>→</span></a></article>)}
      </div>
      <section className="time-offers" aria-labelledby="time-offers-title">
        <div className="option-intro"><h3 id="time-offers-title">Schnitt pro halben oder ganzen Tag</h3><p>Für Privatpersonen wie für Unternehmen: Buchen Sie ein Zeitfenster, das ganz dem Schnitt Ihrer Videos gewidmet ist.</p></div>
        <div className="time-offers-grid">
          <article><h4>Halber Tag – 150 €</h4><p>4 Stunden Arbeit nur für Ihr Projekt.</p></article>
          <article><h4>Ganzer Tag – 280 €</h4><p>8 Stunden Arbeit nur für Ihr Projekt.</p></article>
        </div>
        <p className="time-offers-terms">Arbeitsumfang und Lieferumfang werden vor der Buchung gemeinsam festgelegt. Sichtung des Materials, Schnitt, Korrekturen und Exporte werden auf die gebuchte Zeit angerechnet. Diese Pakete sind ein Kontingent an Arbeitszeit, ohne Garantie, dass das gesamte Projekt in diesem Zeitfenster fertig wird. Jede Überschreitung erfordert Ihre vorherige Zustimmung und ein zusätzliches Angebot.</p>
        <a className="button button-primary" href={QUOTE_MAILTO_DE}>Angebot anfragen</a>
      </section>
      <section className="time-offers podcast-offers" id="podcast" aria-labelledby="podcast-offers-title">
        <div className="option-intro"><p className="kicker">VIDEOPODCAST-SCHNITT</p><h3 id="podcast-offers-title">Ihr gefilmter Podcast, bereit zur Veröffentlichung</h3><p>Für gefilmte Podcasts und Sendungen: eine saubere Folge mit gutem Rhythmus für YouTube, dazu Hochformat-Clips, um jede Folge auf YouTube Shorts, Instagram Reels und TikTok zu bewerben.</p></div>
        <div className="time-offers-grid">
          <article><h4>Folge – 250 €</h4><p>Bis zu 60 Min. Rohmaterial · 1 bis 3 synchronisierte Kameras · Pausen und Versprecher entfernt · Ton bearbeitet und angeglichen · Intro und Outro mit Ihrem Logo (von Ihnen geliefert) · 1 Export im Querformat 16:9.</p></article>
          <article><h4>Folge + 3 Clips – 350 €</h4><p>Die komplette Folge plus 3 untertitelte Hochformat-Clips von 30 bis 60 Sekunden, bereit für soziale Netzwerke.</p></article>
          <article><h4>Zusätzlicher Clip – 35 €</h4><p>Ein untertitelter Hochformat-Clip von 30 bis 60 Sekunden aus Ihrer Folge.</p></article>
          <article><h4>Monatlicher Podcast – 1.250 € / Monat</h4><p>4 Folgen und 12 Clips pro Monat · 150 €/Monat gespart gegenüber 4 Paketen „Folge + 3 Clips“ (1.400 €).</p></article>
        </div>
        <p className="time-offers-terms">Bei mehr als 60 Min. Rohmaterial erhalten Sie vor jeder Überschreitung ein zusätzliches Angebot. Zusätzlicher Feinschliff zu den Optionspreisen: Vorschaubild 75 €, erweiterte Farbkorrektur 190 €; animierte Kapiteltitel auf Anfrage. Monatspaket: zu Beginn jedes Zeitraums zahlbar, ohne Mindestlaufzeit, mit denselben Regeln für Abrechnung und Übertrag wie bei der regelmäßigen Zusammenarbeit.</p>
        <a className="button button-primary" href={QUOTE_MAILTO_DE}>Angebot anfragen</a>
      </section>
      {audience === "business" && <section className="time-offers monthly-offers" aria-labelledby="monthly-offers-title">
        <div className="option-intro"><p className="kicker">REGELMÄSSIGE ZUSAMMENARBEIT · UNTERNEHMEN</p><h3 id="monthly-offers-title">Ein Schnittpartner für Ihre regelmäßigen Inhalte</h3><p>Reservieren Sie eine Anzahl von Tagen für Ihre Projekte und profitieren Sie von einem Staffelpreis, einem einzigen Ansprechpartner und einem im Voraus vereinbarten Zeitplan.</p></div>
        <div className="time-offers-grid monthly-offers-grid">
          {[
            { days: 4, hours: 32, price: "1.040", daily: 260, saving: 80, percent: "7,1", commitments: [{ months: 3, price: "1.020", daily: 255, saving: 100, percent: "8,9" }, { months: 6, price: "1.000", daily: 250, saving: 120, percent: "10,7" }] },
            { days: 8, hours: 64, price: "2.000", daily: 250, saving: 240, percent: "10,7", commitments: [{ months: 3, price: "1.960", daily: 245, saving: 280, percent: "12,5" }, { months: 6, price: "1.920", daily: 240, saving: 320, percent: "14,3" }] },
            { days: 12, hours: 96, price: "2.880", daily: 240, saving: 480, percent: "14,3", commitments: [{ months: 3, price: "2.820", daily: 235, saving: 540, percent: "16,1" }, { months: 6, price: "2.760", daily: 230, saving: 600, percent: "17,9" }] },
          ].map(offer => <article key={offer.days}><h4>{offer.days} Tage pro Monat</h4><p>{offer.hours} Stunden reservierte Arbeitszeit</p><strong className="monthly-price">{offer.price} € / Monat</strong><p>Ohne Mindestlaufzeit · entspricht {offer.daily} € pro 8-Stunden-Tag</p><p className="monthly-saving">Ersparnis: {offer.saving} €/Monat ({offer.percent} %)</p><div className="monthly-commitments" style={{ marginTop: 18, paddingTop: 14, borderTop: "1px solid rgba(255,255,255,.12)" }}>{offer.commitments.map(c => <p key={c.months} style={{ margin: "6px 0" }}><strong>Mindestlaufzeit {c.months} Monate: {c.price} € / Monat</strong><br/>entspricht {c.daily} € pro Tag · Ersparnis: {c.saving} €/Monat ({c.percent} %)</p>)}</div></article>)}
        </div>
        <p className="time-offers-terms">Ersparnis berechnet gegenüber einzeln gebuchten Tagen zu 280 €, bei gleichem Arbeitsumfang.</p>
        <p className="time-offers-terms"><strong>Zahlung und Laufzeit.</strong> Der Preis wird zu Beginn jedes Monatszeitraums gezahlt, der an dem im Angebot festgelegten Datum beginnt, und reserviert die angegebene Stundenzahl. Ohne Mindestlaufzeit: Verlängerung in gegenseitigem Einvernehmen. Mit einer Mindestlaufzeit von 3 oder 6 Monaten: reduzierter Preis und für die gesamte Laufzeit festes Volumen, abgerechnet pro Zeitraum; beenden Sie die Zusammenarbeit auf eigenen Wunsch vorzeitig, wird die Kündigung zum Ende des laufenden Zeitraums wirksam und der bereits gewährte Rabatt wird nachberechnet.</p>
        <p className="time-offers-terms"><strong>In der reservierten Zeit enthalten.</strong> Vorbereitung und Sichtung, Schnitt, einfache Titel und Grafiken, grundlegende Bild- und Tonbearbeitung, einfache Untertitel, Korrekturen und Exporte, im Viertelstundentakt angerechnet. Nur zur Orientierung, nicht vertraglich: 4 Tage, bis zu 8 Kurzvideos oder 1 bis 2 Videos von 3 bis 5 Min.; 8 Tage, bis zu 16 Kurzvideos oder 3 bis 4 Videos von 3 bis 5 Min., dazu 1 einfaches Motion-Design-Element; 12 Tage, bis zu 24 Kurzvideos oder 5 bis 6 Videos von 3 bis 5 Min., dazu 2 einfache Motion-Design-Elemente.</p>
        <p className="time-offers-terms"><strong>Nicht enthalten, nach Angebot.</strong> 3D-Animation (ab 450 €), individuelle 2D-Animation (ab 420 €), aufwendiges Motion Design, kostenpflichtige Ressourcen (Musik, Bilder, Schriften), Sprecheraufnahmen (Voice-over), Übersetzung, Herausgabe der Projektdateien und Express-Lieferung.</p>
        <p className="time-offers-terms"><strong>Abrechnung und nicht genutzte Stunden.</strong> Eine Übersicht über verbrauchte und verbleibende Zeit erhalten Sie mit jeder Lieferung und am Ende jedes Zeitraums. Bis zu 25 % des Volumens (je nach Paket 1, 2 oder 3 Tage) können nur in den folgenden Zeitraum übertragen werden; darüber hinaus verfallen nicht genutzte Stunden und werden nicht erstattet. Verursacht BG EDITWORKS eine Verzögerung, werden alle Stunden übertragen; wird die Zusammenarbeit nicht fortgesetzt, bleiben sie einen weiteren Monat nutzbar oder werden erstattet. Kommen Ihre Dateien oder Rückmeldungen verspätet, gilt für die nicht genutzte reservierte Zeit dieselbe Übertragsregel. Jede Überschreitung erfordert Ihre vorherige Zustimmung und wird zum Stundensatz Ihres Pakets berechnet.</p>
        <a className="button button-primary" href="mailto:bgeditworks@gmail.com?subject=Monatliche%20Zusammenarbeit">Über eine Zusammenarbeit sprechen</a>
      </section>}
      {home && <a className="text-link" href="/de/preise">Alle Preise ansehen <span>→</span></a>}
      </>}
      {show("options") && <>
      <div className="option-panel" id="optionen" data-reveal>
        <div className="option-intro"><p className="kicker">OPTIONEN NACH WAHL</p><OptionHeading>Ergänzen Sie Ihren Schnitt.</OptionHeading><p>Richtpreise zusätzlich zum Grundpaket. Jede Option wird vor Arbeitsbeginn im Angebot bestätigt. Es wird keine Umsatzsteuer berechnet (französische Kleinunternehmerregelung): TVA non applicable, art. 293 B du CGI.</p></div>
        <div className="option-grid">{options.filter(([name]) => name !== "Express-Lieferung").map(([name, price, note]) => <article key={name}><div><h4>{name}</h4><p>{note}</p></div><strong><small>AB</small>{price}</strong></article>)}</div>
        {(audience === "business" || page === "options") && <div className="professional-options" data-reveal><div className="option-intro"><p className="kicker">FÜR UNTERNEHMEN</p><OptionHeading>Optionen für Unternehmen.</OptionHeading><p>Zusätze, um Ihre Inhalte auf mehreren Kanälen zu veröffentlichen und Ihrer Markenidentität treu zu bleiben.</p></div><div className="option-grid">{professionalOptions.map(([name, price, note]) => <article key={name}><div><h4>{name}</h4><p>{note}</p></div><strong><small>{price === "inklusive" ? "IM PAKET" : "AB"}</small>{price}</strong></article>)}</div></div>}
        {home && <a className="text-link" href="/de/optionen">Alle Optionen <span>→</span></a>}
      </div>
      </>}
      <p className="pricing-note" data-reveal><strong>Endpreise.</strong> Als Kleinunternehmen nach französischem Recht berechne ich keine Umsatzsteuer: Der angezeigte Preis ist der Preis, den Sie zahlen. TVA non applicable, art. 293 B du CGI (keine Umsatzsteuer gemäß Art. 293 B des französischen Steuergesetzbuchs). Die Arbeit erfolgt auf Grundlage der vom Kunden gelieferten Dateien. BG EDITWORKS ist ein unabhängiges Postproduktionsstudio und bietet in diesen Paketen keine Dreharbeiten an. Lizenzpflichtige Musik, Schriften, Bilder oder sonstige kostenpflichtige Ressourcen werden gesondert angeboten.</p>
      {show("pricing") && <div className="conditions" data-reveal><p className="kicker">BEDINGUNGEN DER ZUSAMMENARBEIT</p><div><p><b>Angebot vor Arbeitsbeginn.</b> Umfang, Zeitplan, Lieferumfang und Preis werden vor Beginn der Arbeit vereinbart.</p><p><b>Genaues Briefing.</b> Für die 3D-Animation Basis liefert der Kunde vor Arbeitsbeginn Referenz, Länge, Format, Grafikelemente und das erwartete Ergebnis. Es wird eine Version geliefert.</p><p><b>Festgelegte Korrekturen.</b> Jede neue Version, Richtungsänderung oder Anfrage außerhalb des Umfangs wird nach Vereinbarung zusätzlich berechnet.</p><p><b>Zahlung und Rechte.</b> Zahlungsplan, etwaige Anzahlungen und die Übertragung der Nutzungsrechte sind im Angebot festgelegt.</p></div></div>}
    </section>}

    {show("portfolio") && <section className="section work" id="portfolio">
      <div className="section-heading split" data-reveal><div><p className="kicker">03 — AUSWAHL</p><h2>Showreel<br/><em>BG EDITWORKS.</em></h2></div><p><strong>Portfolio im Aufbau.</strong> Sieben Projekte, darunter zwei für echte Marken: Videoschnitt, ein Markenfilm, ein Gastronomiefilm, Hochformat-Reels, Motion Design, 2D-Animation und ein 3D-Produktfilm. Demonstrationsprojekte für fiktive Marken sind als solche gekennzeichnet.</p></div>
      <ul className="realisation-grid" aria-label="Projekte im Portfolio">{realisations.map(r => <li key={r.id} className="realisation"><a href={`#${r.id}`}><img src={r.image} alt={r.alt ?? ""} width={800} height={450} loading="lazy" /><p>{r.type}</p><span className="realisation-title">{r.title}</span></a></li>)}</ul>
      <article className="showreel-card" id="showreel" data-reveal><video className="showreel-video" controls preload="metadata" poster="/showreel-apercu.jpg" aria-label="Showreel BG EDITWORKS: eine Zusammenstellung von Demonstrationen"><source src="/showreel.mp4" type="video/mp4"/>Ihr Browser unterstützt die Videowiedergabe nicht.</video><div className="showreel-copy"><p className="kicker">SHOWREEL · SCHNITT & ANIMATION</p><h3>Rhythmus für Ihre Bilder.</h3><p>Eine Zusammenstellung von sechs animierten Identitäten, geschnitten und mit Überblendungen und eigenem Soundtrack verbunden.</p><div className="showreel-notes">{animationNotes.map(([title, text]) => <div key={title}><strong>{title}</strong><span>{text}</span></div>)}</div></div></article>
      <article className="showreel-card" id="totem-solaire" style={{ marginTop: 28 }} data-reveal><video className="showreel-video" controls preload="metadata" playsInline aria-label="Eventfilm TOTEM SOLAIRE" poster="/totem-solaire.jpg"><source src="/totem-solaire.mp4" type="video/mp4"/>Ihr Browser unterstützt die Videowiedergabe nicht.</video><div className="showreel-copy"><p className="kicker">EVENTFILM · ELEKTRONISCHE MUSIK</p><h3>TOTEM SOLAIRE</h3><p>Ein audiovisuelles Werk für eine Veranstaltung mit elektronischer Musik, das rhythmischen Schnitt, immersive Atmosphären und visuelles Branding verbindet.</p><div className="showreel-notes"><div><strong>Schnitt</strong><span>Auswahl und Abfolge der Einstellungen, eine sich steigernde Atmosphäre und ein Rhythmus passend zur Musik.</span></div><div><strong>Übergänge</strong><span>Verzerrungen, Zoomfahrten und gezielte Shake-Effekte, um die Höhepunkte zu betonen.</span></div><div><strong>Grafik</strong><span>Titelkarte (Opener) BG EDITWORKS, animierte Titel und Einbindung des Logos von TOTEM SOLAIRE.</span></div><div><strong>Farbe</strong><span>Farbkorrektur und Color Grading: abgestimmte Einstellungen und ein filmischer Look mit petrolfarbenen Schatten und warmen Orangetönen in den Lichtern.</span></div><div><strong>Feinschliff</strong><span>Schnitt und Compositing in 4K, mit einer für das Web optimierten Version.</span></div></div><p>Querformat · 1 Min. 35 Sek.</p></div></article>

      <article className="showreel-card" id="arvelle" style={{ marginTop: 28 }} data-reveal><video className="showreel-video" controls preload="metadata" playsInline aria-label="3D-Produktfilm für den Lautsprecher ARVELLE" poster="/arvelle-affiche.jpg"><source src="/arvelle-film.mp4" type="video/mp4"/>Ihr Browser unterstützt die Videowiedergabe nicht.</video><div className="showreel-copy"><p className="kicker">DEMONSTRATIONSPROJEKT · FIKTIVE MARKE · 3D-PRODUKTFILM</p><h3>ARVELLE, Premium-Lautsprecher.</h3><p>Ein Launchfilm in der Bildsprache des Luxus für einen hochwertigen Lautsprecher: Er tritt aus dem Schatten, die Kamera umkreist das Produkt, Nahaufnahmen verweilen auf den Materialien, dann wird das Logo animiert.</p><div className="showreel-notes"><div><strong>Branding</strong><span>Identität von ARVELLE von Grund auf entwickelt: ein Symbol aus konzentrischen Wellen und einer goldenen Kugel, ein Schriftzug und ein animiertes 3D-Logo.</span></div><div><strong>3D-Modellierung</strong><span>Produkt in Blender aus einem einzigen extrudierten Profil modelliert, mit diamantgeschliffenen Fasen, einem Sockel aus schwarzem Marmor und einer passenden Fernbedienung.</span></div><div><strong>Materialien & Licht</strong><span>Shading: gebürstetes, satiniertes Aluminium in Champagner, strukturierter Akustikstoff, geäderter Marmor. Gezielte Studiobeleuchtung: Softbox im 45°-Winkel, Gegenlicht, Lichtleiste von oben, schwarze Abschattung.</span></div><div><strong>Kamera & Animation</strong><span>Kamerafahrt um das Produkt mit weichen Keyframes, Makroaufnahmen, Schärfeverlagerung und geringe Schärfentiefe.</span></div><div><strong>Rendering</strong><span>Gerendert in Cycles in 4K mit 16 Bit, entrauscht, Farbmanagement AgX.</span></div><div><strong>Schnitt & Grading</strong><span>Geschnitten in Premiere Pro, Schnitte im Takt der Musik, weiche Abblenden auf Schwarz, Weißblende auf das Logo, Lumetri-Grading Einstellung für Einstellung.</span></div><div><strong>Ton & Feinschliff</strong><span>Musikausschnitt ausgewählt und im Takt geschnitten, Lautheit für das Web normalisiert (−14 LUFS), Export in 4K und eine für die Website optimierte Version.</span></div></div><p>Querformat · 3840 × 2160 (4K) · 33 Sekunden<br/>Werkzeuge: Blender, Premiere Pro, Media Encoder · Musik von Pixabay · Gestaltung und Postproduktion von BG EDITWORKS</p></div></article>
      <article className="showreel-card" id="maison-aurele" style={{ marginTop: 28 }} data-reveal><video className="showreel-video" controls preload="metadata" playsInline aria-label="Gastronomiefilm Maison Aurèle: eine Vorspeise und ein Dessert, in der Küche zubereitet" poster="/maison-aurele-affiche.jpg"><source src="/maison-aurele-film.mp4" type="video/mp4"/>Ihr Browser unterstützt die Videowiedergabe nicht.</video><div className="showreel-copy"><p className="kicker">DEMONSTRATIONSPROJEKT · FIKTIVE MARKE · GASTRONOMIEFILM</p><h3>Maison Aurèle, gehobene Küche.</h3><p>Ein Stimmungsfilm für ein gehobenes Restaurant: die Zubereitung einer Vorspeise, einer gefüllten Avocado, dann eines Desserts, einer pochierten Birne mit essbaren Blüten, in der Reihenfolge der Handgriffe, vom rohen Produkt bis zum angerichteten Teller. Ohne Off-Stimme: nur die Musik, drei Sätze in Schreibschrift und die Signatur des Hauses. Geschnitten von einem ehemaligen Koch mit fast zwanzig Jahren in der gehobenen Gastronomie: Jeder Handgriff wird im richtigen Moment gezeigt, so wie er in der Küche wirklich abläuft.</p><div className="showreel-notes"><div><strong>Dramaturgie & Schnitt</strong><span>Auswahl der Einstellungen eines einzigen Kochs, damit eine Figur durch den Film führt, Aufbau in zwei Gängen (Vorspeise, dann Dessert), Schnitte auf den Akkorden der Musik, wechselnde Einstellungslängen und eine Atempause vor dem fertigen Teller.</span></div><div><strong>Zeitlupe</strong><span>4K-Material mit 50 Bildern pro Sekunde, mit 50 % auf einer 25-fps-Timeline abgespielt: Jedes Quellbild wird zu einem Bild des Films, ohne Interpolation und ohne Ruckeln.</span></div><div><strong>Color Grading</strong><span>Lumetri-Grading in zwei Schritten. Zuerst die technische Korrektur jeder Einstellung (Belichtung, Weißabgleich, Kontrast, Lichter, Schwarzwerte), an den Scopes kontrolliert. Danach ein dunkler, warmer Look für den ganzen Film, mit dosierter Sättigung und dezenter Vignette. Helligkeitsunterschiede zwischen benachbarten Einstellungen wurden gemessen und angeglichen, damit die Schnitte unsichtbar bleiben.</span></div><div><strong>Bildausschnitt & Bewegung</strong><span>Neue Bildausschnitte aus der 4K-Quelle, um das Produkt freizustellen, langsame, weich beschleunigte und abgebremste Fahrten auf den Teller zu, eine Eröffnung, die aus dem Schwarz aufleuchtet, und ein leichter Rauch als Überlagerung auf dem fertigen Dessert.</span></div><div><strong>Animierte Titel</strong><span>Drei Sätze auf Französisch in Monsieur La Doulaise, einer eleganten Schreibschrift: Die Schrift blendet sich ein, steigt leicht an und wird dabei scharf, bleibt gut lesbar stehen und verschwindet weich. Schlusstafel: Der Name erscheint, eine goldene Linie öffnet sich darunter, dann verschwindet alles in einer Kaskade auf der letzten Note.</span></div><div><strong>Ton & Feinschliff</strong><span>Musik für Klavier und Streicher auf ihren Phrasen geschnitten, Coda verlängert, um auf einem gehaltenen Ton zu enden, Lautstärkeautomation, Lautheit für das Web normalisiert (−14 LUFS, Spitze unter −1 dBTP). Export in 4K und eine für die Website optimierte Version.</span></div></div><p>Querformat · 3840 × 2160 (4K), Webversion in 1080p · 47 Sekunden<br/>Werkzeuge: Premiere Pro, Media Encoder · Filmmaterial von Pexels (Oğuzhan Kara, cottonbro studio) · Musik von Universfield (Pixabay) · Schnitt und Postproduktion von BG EDITWORKS</p></div></article>
      <article className="portfolio-video-card" id="sherbrooke" data-reveal><div className="portfolio-video-frame"><video controls preload="metadata" playsInline poster="/sherbrooke-apercu.jpg" aria-label="Reel für den Weihnachtsmarkt am Bahnhof Sherbrooke"><source src="/sherbrooke-reel.mp4" type="video/mp4"/>Ihr Browser unterstützt die Videowiedergabe nicht.</video></div><div className="portfolio-video-copy"><p className="kicker">KUNDENAUFTRAG · SOCIAL-MEDIA-FORMAT</p><h3>Weihnachtsmarkt am Bahnhof Sherbrooke.</h3><p>Ein Reel im Auftrag des Kunden aus seinem eigenen Material, das die festliche Stimmung des Marktes im Hochformat einfängt. Der Kunde war mit dem Ergebnis zufrieden.</p><div className="showreel-notes"><div><strong>Schnitt & Bildausschnitt</strong><span>Auswahl der Höhepunkte, eine kurze Neumontage und Anpassung jeder Einstellung an das Hochformat 9:16.</span></div><div><strong>Color Grading</strong><span>Abgestimmte Einstellungen, Kontrast und Farben im Dienst der Weihnachtsstimmung.</span></div><div><strong>Typografie & Grafik</strong><span>Animierte Titel gestaltet, Termine und Logo eingebunden, Grafiken im Stil der Veranstaltung.</span></div><div><strong>Rhythmus & Ton</strong><span>Schnitt und Übergänge auf die gelieferte Musik abgestimmt.</span></div></div><p>Hochformat · 1080 × 1920 · etwa 15 Sekunden<br/>Material und Musik vom Kunden geliefert · Postproduktion von BG EDITWORKS</p></div></article>
      <article className="portfolio-video-card is-square" id="oop-cafes" data-reveal><div className="portfolio-video-frame"><video controls preload="metadata" playsInline poster="/oop-cafes-affiche.jpg" aria-label="Markenfilm für OOP’ Spezialitätenkaffee: die Reise des Kaffees von der Plantage bis zur Tasse"><source src="/oop-cafes-film.mp4" type="video/mp4"/>Ihr Browser unterstützt die Videowiedergabe nicht.</video></div><div className="portfolio-video-copy"><p className="kicker">KOSTENLOSER TEST FÜR EINE MARKE · MARKENFILM · SOCIAL-MEDIA-FORMAT</p><h3>OOP’ Spezialitätenkaffee, Bretagne.</h3><p>Quadratischer 45-Sekunden-Film für Instagram: die Reise des Kaffees von der Plantage bis zur Tasse. Zeitlupen, warmes Grading, neu gezeichnetes und animiertes Logo.</p><div className="showreel-notes"><div><strong>Dramaturgie & Schnitt</strong><span>Von der Bohne bis zur Tasse: Plantage, Ernte, Reise auf dem Luftweg, Röstung, Zubereitung zu Hause und Genuss, bis zur Kaffeepackung der Marke; Schnitte im Rhythmus der Musik.</span></div><div><strong>Material & Zeitlupe</strong><span>Videos und Fotos der Marke, ergänzt durch lizenzfreie Aufnahmen für Herkunft, Röstung und Genuss; Zeitlupen und langsame Kamerafahrten, die die Fotos lebendig machen.</span></div><div><strong>Color Grading</strong><span>Ein warmer, weicher Look für alle Einstellungen, der Handyaufnahmen und professionelle Aufnahmen aufeinander abstimmt.</span></div><div><strong>Logo & Typografie</strong><span>Logo als Vektor neu gezeichnet und animiert (Linienzug, Tropfen, Slogan), sieben animierte Sätze in Cormorant Garamond Kursiv und ein abschließender Instagram-Hinweis.</span></div></div><p>Quadratisches Format · 1080 × 1080 · 45 Sekunden<br/>Material und Logo von der Marke geliefert · Aufnahmen von Pexels und Mixkit · Musik von Pixabay · Postproduktion von BG EDITWORKS</p></div></article>
      <article className="portfolio-video-card" id="lysandre-fils" data-reveal><div className="portfolio-video-frame"><video controls preload="metadata" playsInline poster="/lysandre-fils-affiche.jpg" aria-label="Werbe-Reel für Feinschmuck von Lysandre & Fils"><source src="/lysandre-fils-reel.mp4" type="video/mp4"/>Ihr Browser unterstützt die Videowiedergabe nicht.</video></div><div className="portfolio-video-copy"><p className="kicker">DEMONSTRATIONSPROJEKT · FIKTIVE MARKE · SOCIAL-MEDIA-FORMAT</p><h3>Lysandre &amp; Fils, Feinschmuck.</h3><p>Ein Werbe-Reel von 30 Sekunden für ein fiktives Schmuckhaus in Lausanne: ein einziger Ring, inszeniert wie auf einer Drehvitrine, mit einer Erzählung, die den Blick bis zu den Kontaktdaten des Hauses führt.</p><div className="showreel-notes"><div><strong>Schnitt & Rhythmus</strong><span>Sechs lange Einstellungen, verlangsamt mit Optical-Flow-Interpolation, Überblendungen und Schnitte auf die Einsätze der Musik gesetzt.</span></div><div><strong>Grading & Retusche</strong><span>Tiefe Schwarztöne, kontrollierte Lichter, natürlich wiedergegebenes Roségold; die Gravur des ursprünglichen Herstellers mit Masken unscharf gemacht.</span></div><div><strong>Typografie & Erzählung</strong><span>Animierter Text in Bodoni Moda, synchron zur Musik, innerhalb der sicheren Zone der sozialen Netzwerke, Abschlusstafel mit Kontaktdaten.</span></div><div><strong>Ton</strong><span>Musik für Klavier und Violine, Ausschnitt so gewählt, dass er auf der Abschlusstafel ausklingt, Lautheit für das Web normalisiert.</span></div></div><p>Hochformat · 2160 × 3840 (4K) · 30 Sekunden<br/>Material von Pexels (Quang Viet Nguyen) · Musik von Mixkit · Postproduktion von BG EDITWORKS</p></div></article>
      {home && <a className="text-link" href="/de/portfolio">Das ganze Portfolio ansehen <span>→</span></a>}
    </section>}

    {show("process") && <section className="section process" id="ablauf">
      <div className="section-heading" data-reveal><p className="kicker">04 — ABLAUF</p><h2>Einfach. Klar.<br/><em>Unter Kontrolle.</em></h2></div>
      <div className="steps">{steps.map(step => <article key={step[0]} data-reveal><span>{step[0]}</span><h3>{step[1]}</h3><p>{step[2]}</p></article>)}</div>
      {home && <a className="text-link" href="/de/ablauf">So arbeite ich, im Detail <span>→</span></a>}
    </section>}
    {page === "services" && <ServicesFaqDe />}
    {page === "process" && <ProcessFaqDe />}

    {home && <>
    <section className="studio" id="studio">
      <div className="studio-visual" aria-hidden="true"><div className="monitor"><span>BG</span><i/><i/><i/></div><div className="desk"/></div>
      <div className="studio-copy" data-reveal><p className="kicker">05 — DAS STUDIO</p><h2>Eine Person.<br/><em>Eine Vision.</em></h2><p>BG EDITWORKS ist ein unabhängiges Studio: Ihr Projekt wird von Anfang bis Ende von einer einzigen Person betreut, mit direkter Kommunikation und ständiger Sorgfalt.</p><p>Die Flexibilität eines Freiberuflers, mit einer strukturierten Methode und professionellem Anspruch. Mit Sitz in Frankreich, aus der Ferne tätig für Kunden in Frankreich und in allen französisch-, englisch- und deutschsprachigen Ländern.</p><a className="text-link" href="/de/ueber-mich">DAS STUDIO KENNENLERNEN <span>→</span></a></div>
    </section>

    <section className="section client-feedback" id="kundenbewertungen" aria-labelledby="client-reviews-title">
      <p className="kicker">NACH DER LIEFERUNG</p>
      <h2 id="client-reviews-title">IHR PROJEKT.<br/><em>IHRE MEINUNG.</em></h2>
      <p>Das Ergebnis, die Kommunikation, was besser sein könnte: Erzählen Sie mir von Ihrer Erfahrung mit BG EDITWORKS.</p>
      <blockquote className="client-review" style={{margin:"28px 0 8px",padding:"26px 30px",maxWidth:760,border:"1px solid #ffffff20",borderLeft:"3px solid var(--red)",background:"#ffffff08"}}><p style={{margin:0,fontSize:18,lineHeight:1.7,color:"#ece9e6"}}>„Die Arbeit wurde schnell und sehr gut erledigt. Die Kommunikation war reibungslos und das Projekt wurde sofort verstanden. Ich bin mit der Leistung sehr zufrieden.“</p><div style={{marginTop:16,fontSize:12,letterSpacing:1,textTransform:"uppercase",color:"#a9a4a0"}}><b style={{color:"var(--red)"}}>Kundin von BG EDITWORKS</b> · Videoschnitt für soziale Netzwerke · Zufriedenheit 5/5 · Aus dem Französischen übersetzt</div></blockquote>
      <blockquote className="client-review" id="bewertung-oop-cafes" style={{margin:"20px 0 8px",padding:"26px 30px",maxWidth:760,border:"1px solid #ffffff20",borderLeft:"3px solid var(--red)",background:"#ffffff08"}}><p lang="fr" style={{margin:0,fontSize:18,lineHeight:1.7,color:"#ece9e6"}}>« Je trouve que c’est une très belle vidéo, surtout pour un premier essai. Il y a des éléments vraiment sympas, notamment les animations et les mouvements du logo. […] vous avez su rechercher et intégrer des images complémentaires de manière assez harmonieuse. Bravo pour votre travail et votre créativité. »</p><p style={{margin:"12px 0 0",fontSize:15,lineHeight:1.7,color:"#a9a4a0"}}>„Ich finde, es ist ein sehr schönes Video, gerade für einen ersten Versuch. Es gibt wirklich schöne Elemente, vor allem die Animationen und die Bewegungen des Logos. […] Sie haben es verstanden, ergänzende Bilder zu finden und recht harmonisch einzubinden. Bravo für Ihre Arbeit und Ihre Kreativität.“</p><div style={{marginTop:16,fontSize:12,letterSpacing:1,textTransform:"uppercase",color:"#a9a4a0"}}><b style={{color:"var(--red)"}}>Carolina, OOP’ Cafés de spécialité</b> · Markenfilm für Instagram · Aus dem Französischen übersetzt · <a href="/de/portfolio#oop-cafes" style={{color:"inherit"}}>Zum Film</a></div></blockquote>
      <a className="button button-primary" href="/feedback">Bewertung abgeben (Formular auf Französisch) <span aria-hidden="true">↗</span></a>
      <p className="feedback-disclosure">Ihre Rückmeldung kann privat bleiben. Veröffentlicht wird nur mit Ihrer Erlaubnis und nach Prüfung, dass der Auftrag tatsächlich stattgefunden hat.</p>
    </section>
    </>}

    <section className="contact" id="kontakt">
      <p className="kicker" data-reveal>06 — KONTAKT</p><h2 data-reveal>IHR NÄCHSTER FILM<br/>BEGINNT <em>HIER.</em></h2>
      <div className="contact-row" data-reveal><div className="contact-details"><a className="phone" href="tel:+33614422782">+33 6 14 42 27 82 <span>↗</span></a><a className="email" href="mailto:bgeditworks@gmail.com">bgeditworks@gmail.com <span>↗</span></a></div><div className="contact-actions"><a className="button button-primary" href={QUOTE_MAILTO_DE}>Angebot anfragen</a><a className="button button-ghost" href="tel:+33614422782">Studio anrufen</a></div></div>
      <p className="contact-note">Zusammenarbeit aus der Ferne · Frankreich und alle französisch-, englisch- und deutschsprachigen Länder · auf Deutsch, Französisch und Englisch</p>
    </section>

    <footer><a className="brand" href="/de"><span>BG</span><b>EDITWORKS</b></a><p>Unabhängiges Postproduktionsstudio<br/>Schnitt · Motion Design · 2D- und 3D-Animation<br/><a href="mailto:bgeditworks@gmail.com">bgeditworks@gmail.com</a></p><div><a href="/de/leistungen">Leistungen</a><a href="/de/preise">Preise</a><a href="/de/optionen">Optionen</a><a href="/de/portfolio">Portfolio</a><a href="/de/ablauf">Ablauf</a><a href="/de/ueber-mich">Über mich</a><a href="/de#kontakt">Kontakt</a><a href={frenchEquivalent[here]} hrefLang="fr" lang="fr">Version française</a><a href={englishEquivalent[here]} hrefLang="en" lang="en">English version</a><a href="/mentions-legales">Impressum (auf Französisch)</a><a href="/conditions-de-vente">AGB (auf Französisch)</a><a href="/politique-de-confidentialite">Datenschutz (auf Französisch)</a></div><small>© 2026 Bertrand Paul Emmanuel GEORGES EI — BG EDITWORKS</small></footer>
  </main>;
}
