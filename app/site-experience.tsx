"use client";

import { useEffect, useRef, useState } from "react";
import { type PageKey, PageIntro, MethodFaq, NievreContent, ServicesFaq } from "./page-content";

const services = [
  { n: "01", title: "Montage vidéo", tool: "Premiere Pro", image: "/process-ajustements.webp", position: "center", text: "Interviews, podcasts filmés, contenus de marque, formats YouTube et réseaux sociaux : un montage précis, rythmé et pensé pour votre audience." },
  { n: "02", title: "Motion Design", tool: "After Effects", image: "/process-creation.webp", position: "center", text: "Titres, habillages graphiques, logos animés et transitions sur mesure pour donner une identité forte à vos contenus." },
  { n: "03", title: "Animation 2D", tool: "Design en mouvement", image: "/process-echange.webp", position: "center 42%", text: "Des animations claires et modernes pour expliquer, promouvoir ou raconter votre message avec impact." },
  { n: "04", title: "Animation 3D", tool: "Blender", image: "/arvelle-affiche.jpg", position: "center", text: "Logos, textes et objets simples animés en 3D, modélisés et éclairés dans Blender à partir d’un brief précis, pour une présentation premium." },
  { n: "05", title: "Post-production", tool: "Image · Son · Export", image: "/process-cadrage.webp", position: "center", text: "Étalonnage, nettoyage audio, sous-titrage et exports optimisés pour chaque canal de diffusion." },
];

const realisations = [
  { id: "showreel", type: "SHOWREEL · LOGOS ANIMÉS", title: "Six identités animées", image: "/miniature-showreel.webp" },
  { id: "totem-solaire", type: "ÉVÉNEMENTIEL · ÉLECTRO", title: "TOTEM SOLAIRE", image: "/miniature-totem-solaire.webp" },
  { id: "arvelle", type: "FILM PRODUIT 3D · DÉMONSTRATION", title: "ARVELLE", image: "/miniature-arvelle.webp" },
  { id: "maison-aurele", type: "FILM GASTRONOMIQUE · DÉMONSTRATION", title: "Maison Aurèle", image: "/miniature-maison-aurele.webp" },
  { id: "sherbrooke", type: "RÉEL VERTICAL · COMMANDE", title: "Marché de Noël de la Gare de Sherbrooke", image: "/miniature-sherbrooke.webp" },
  { id: "oop-cafes", type: "FILM DE MARQUE · ESSAI OFFERT", title: "OOP’ Cafés de spécialité", image: "/miniature-oop-cafes.webp", alt: "Film de marque pour OOP’ Cafés de spécialité" },
  { id: "lysandre-fils", type: "RÉEL VERTICAL · DÉMONSTRATION", title: "Lysandre & Fils", image: "/miniature-lysandre-fils.webp" },
  { id: "forge", type: "RÉEL SPORT · DÉMONSTRATION", title: "FORGE", image: "/miniature-forge.webp", alt: "Réel sport FORGE, démonstration de transitions" },
];

const animationNotes = [
  ["Géométrique", "Cercle, carré et arc se combinent progressivement pour composer le logo."],
  ["Glitch", "Déformation numérique, balayages et lignes lumineuses donnent une énergie digitale."],
  ["Cartoon", "Lettres colorées, fond à rayons et étincelles installent un ton illustré et dynamique."],
  ["Encre", "Une tache d’encre révèle le logo sur une matière papier texturée."],
  ["Cinématique", "Logo en relief, profondeur et halos lumineux créent une présentation premium."],
  ["Prestige", "Cadre doré, logo métallique et particules composent une finition élégante."],
];

const steps = [
  ["01", "Échange", "Vous partagez votre objectif, vos références et vos fichiers."],
  ["02", "Cadrage", "Le besoin, le planning et les livrables sont formalisés dans un devis."],
  ["03", "Création", "Le montage et les animations prennent forme, dans le délai fixé avec vous au devis selon la durée et la complexité du projet."],
  ["04", "Ajustements", "Corrections selon les conditions définies dans le devis."],
  ["05", "Livraison", "Vous recevez les fichiers finaux, optimisés pour leur destination."],
];

const packagesByAudience = {
  particulier: [
    { name: "Montage personnel premium", price: "480 €", description: "Pour transformer vos vidéos personnelles en un film propre, rythmé et agréable à partager.", details: ["Échange et cadrage du besoin", "Jusqu’à 30 min de rushes", "Montage jusqu’à 3 min livrées", "Coupes, rythme et transitions sobres", "Titrage simple", "Correction image et son de base", "1 format d’export", "Corrections selon le devis"] },
    { name: "Créateur & réseaux", price: "690 €", featured: true, description: "Pour YouTube, Instagram, TikTok ou une présentation personnelle avec davantage d’impact.", details: ["Jusqu’à 45 min de rushes", "Montage jusqu’à 5 min livrées", "Rythme dynamique et storytelling", "Titres animés simples", "Sous-titres simples", "Traitement image et son", "1 déclinaison de format", "Corrections selon le devis"] },
    { name: "Film souvenir / événement", price: "950 €", description: "Pour raconter un anniversaire, un voyage, une cérémonie ou un événement à partir de vos images.", details: ["Jusqu’à 90 min de rushes", "Montage jusqu’à 10 min livrées", "Construction narrative", "Musique et titrage", "Transitions et habillage adaptés", "Harmonisation image et son", "1 format d’export", "Livraison numérique"] },
  ],
  professionnel: [
    { name: "Montage professionnel", price: "650 €", description: "Pour une interview, une présentation, une vidéo de marque ou un contenu éditorial.", details: ["Brief et cadrage professionnel", "Jusqu’à 45 min de rushes", "Montage jusqu’à 3 min livrées", "Intégration de votre identité visuelle", "Titrage et transitions", "Traitement image et son", "1 format d’export", "Droits définis dans le devis"] },
    { name: "Montage + Motion", price: "890 €", featured: true, description: "Pour une vidéo de marque enrichie de titres animés et d’un habillage graphique cohérent.", details: ["Jusqu’à 60 min de rushes", "Montage jusqu’à 5 min livrées", "Titres et habillage sur After Effects", "Jusqu’à 5 éléments en motion design", "Sous-titres simples", "Traitement image et son renforcé", "2 formats d’export", "Corrections selon le devis"] },
    { name: "Campagne multi-format", price: "1 450 €", description: "Pour une campagne, un lancement ou une série de contenus déclinés sur plusieurs canaux.", details: ["Jusqu’à 90 min de rushes", "1 montage principal jusqu’à 8 min", "Jusqu’à 3 déclinaisons courtes", "Motion design personnalisé", "Étalonnage et traitement audio avancés", "Exports multi-plateformes", "Organisation des livrables", "Planning et droits définis au devis"] },
  ],
};

const professionalOptions = [
  ["Déclinaison multi-format", "95 €", "par format supplémentaire · vertical, carré ou horizontal"],
  ["Habillage de marque", "180 €", "titres, couleurs et éléments graphiques de votre identité"],
  ["Export multi-plateformes", "inclus", "livraison adaptée aux canaux prévus au devis"],
  ["Livraison prioritaire", "+ 35 %", "délai raccourci, sous réserve de disponibilité"],
];

const options = [
  ["Montage à l’heure", "40 €", "tout compris · minimum 2 h"],
  ["Pack 5 heures", "190 €", "prépayé · remise de 5 % · valable 3 mois"],
  ["Pack 10 heures", "360 €", "prépayé · remise de 10 % · valable 3 mois"],
  ["Rushes supplémentaires", "120 €", "par tranche de 30 min"],
  ["Sous-titrage", "90 €", "jusqu’à 5 min"],
  ["Format supplémentaire", "95 €", "vertical, carré ou horizontal"],
  ["Miniature / visuel de couverture", "75 €", "1 proposition"],
  ["Étalonnage avancé", "190 €", "harmonisation et look renforcé"],
  ["Nettoyage audio avancé", "140 €", "selon la qualité des sources"],
  ["Motion design supplémentaire", "260 €", "module graphique simple"],
  ["Animation 2D personnalisée", "420 €", "séquence courte"],
  ["Animation 3D de base", "450 €", "brief précis · une version livrée · logo, texte ou objet simple"],
  ["Remise des fichiers sources", "180 €", "si techniquement possible et prévu"],
  ["Livraison prioritaire", "+ 35 %", "délai raccourci, sous réserve de disponibilité"],
];

const englishEquivalent: Record<string, string> = { home: "/en", services: "/en/services", offres: "/en/pricing", options: "/en/options", portfolio: "/en/portfolio", methode: "/en/process", nievre: "/en" };
const germanEquivalent: Record<string, string> = { home: "/de", services: "/de/leistungen", offres: "/de/preise", options: "/de/optionen", portfolio: "/de/portfolio", methode: "/de/ablauf", nievre: "/de" };

export function SiteExperience({ page }: { page?: PageKey } = {}) {
  const home = !page;
  const show = (name: PageKey) => home || page === name;
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [audience, setAudience] = useState<keyof typeof packagesByAudience>("professionnel");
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
  return <main className={page ? `page-${page}` : undefined}>
    <header className="nav-shell">
      <a className="brand" href="/" aria-label="BG Editworks, accueil"><span>BG</span><b>EDITWORKS</b></a>
      <button ref={menuButton} className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="navigation-principale" aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}><i/><i/></button>
      <nav id="navigation-principale" className={menuOpen ? "open" : ""} aria-label="Navigation principale">
        <a onClick={close} href="/services">Services</a><a onClick={close} href="/offres">Offres & tarifs</a><a onClick={close} href="/options">Options</a><a onClick={close} href="/portfolio">Portfolio</a><a onClick={close} href="/methode">Méthode</a><a onClick={close} href="/a-propos">Le studio</a>
        <a onClick={close} href="/feedback">Avis clients</a><a onClick={close} href={englishEquivalent[page ?? "home"]} hrefLang="en" lang="en" aria-label="English version">EN</a><a onClick={close} href={germanEquivalent[page ?? "home"]} hrefLang="de" lang="de" aria-label="Deutsche Version">DE</a><a onClick={close} className="nav-cta" href="/devis">Devis en ligne</a>
      </nav>
    </header>

    {home ? <>
    <section className="hero" id="top">
      <div className="hero-scene" aria-hidden="true"><div className="smoke smoke-a"/><div className="smoke smoke-b"/><div className="camera"><span className="reel reel-a"/><span className="reel reel-b"/><span className="camera-body"/><span className="lens"/><span className="tripod"/></div><div className="scanline"/></div>
      <div className="hero-copy">
        <h1 className="eyebrow"><span/> Monteur vidéo freelance &amp; motion designer</h1>
        <p className="hero-title">DONNEZ DU <em>RYTHME</em><br/>À VOS IMAGES.</p>
        <p className="hero-lead">Montage vidéo, motion design, animation 2D et 3D pour transformer vos rushes en contenus qui captent l’attention.</p>
      <div className="hero-actions"><a className="button button-primary" href="/offres">Voir les offres <span>↘</span></a><a className="button button-ghost" href="/devis">Devis en ligne</a></div>
      </div>
      <div className="hero-index" aria-hidden="true">PLAY <span>00:01:24</span></div>
      <a className="scroll" href="#services"><span/> DÉFILER</a>
    </section>

    <section className="statement" data-reveal><p>UNE IDÉE. DES RUSHES.</p><h2>UN RÉCIT QUI<br/><em>RESTE EN TÊTE.</em></h2><p className="statement-note">Chaque coupe, chaque mouvement et chaque silence servent une intention.</p></section>
    </> : <PageIntro page={page!} />}

    {show("services") && <section className="section services" id="services">
      <div className="section-heading" data-reveal><p className="kicker">01 — EXPERTISE</p><h2>Un regard complet<br/>sur vos <em>images.</em></h2></div>
      <div className="service-list">{services.map((service) => <article key={service.n} className="service" data-reveal><div className="service-image" style={{ backgroundImage: `url(${service.image})`, backgroundPosition: service.position }} aria-hidden="true"><span>{service.n}</span></div><div className="service-title"><p>{service.tool}</p><h3>{service.title}</h3></div><p className="service-text">{service.text}</p><span className="service-arrow">↗</span></article>)}</div>
      {home && <a className="text-link" href="/services">Tous les services de montage <span>→</span></a>}
    </section>}

    {(show("offres") || show("options")) && <section className="section pricing" id="tarifs">
      {show("offres") && <>
      <div className="section-heading split" id="offres" data-reveal><div><p className="kicker">02 — OFFRES & TARIFS</p><h2>Choisissez votre<br/><em>profil.</em></h2></div><p>Particulier ou professionnel : sélectionnez votre profil pour afficher les prestations adaptées. Tous les montants sont des prix de départ TTC, confirmés par un devis. TVA non applicable, art. 293 B du CGI.</p></div>
      <div className="audience-switch" role="tablist" aria-label="Choisir le type de client" data-reveal>
        <button role="tab" aria-selected={audience === "professionnel"} className={audience === "professionnel" ? "active" : ""} onClick={() => setAudience("professionnel")}><span>01</span> Je représente une entreprise</button>
        <button role="tab" aria-selected={audience === "particulier"} className={audience === "particulier" ? "active" : ""} onClick={() => setAudience("particulier")}><span>02</span> Je suis un particulier</button>
      </div>
      <div className="audience-summary" data-reveal><p>{audience === "particulier" ? "Vidéos personnelles, créateurs, réseaux sociaux, souvenirs et événements — montage réalisé à partir de vos propres rushes." : "Interviews, vidéos de marque, contenus éditoriaux, campagnes et déclinaisons multi-formats — avec un cadre de production professionnel."}</p><a href="/options">Voir les options <span>→</span></a></div>
      <div className={`price-grid ${audience}`}>
        {packagesByAudience[audience].map((item) => <article className={item.featured ? "featured" : ""} data-reveal key={`${audience}-${item.name}`}><p className="price-tag">{item.name}</p><h3><small>À PARTIR DE · TTC</small> {item.price}</h3><p>{item.description}</p><ul>{item.details.map(detail => <li key={detail}>{detail}</li>)}</ul><a href="/devis">Construire mon devis <span>→</span></a></article>)}
      </div>
      <section className="time-offers" aria-labelledby="time-offers-title">
        <div className="option-intro"><h3 id="time-offers-title">Montage à la demi-journée ou à la journée</h3><p>Pour les particuliers et les professionnels, réservez un créneau consacré au montage de vos vidéos.</p></div>
        <div className="time-offers-grid">
          <article><h4>Demi-journée — 150 € TTC</h4><p>4 heures de travail consacrées à votre projet.</p></article>
          <article><h4>Tarif à la journée — 280 € TTC</h4><p>8 heures de travail consacrées à votre projet.</p></article>
        </div>
        <p className="time-offers-terms">Le contenu de la prestation et les livrables sont définis ensemble avant réservation. Le dérushage, le montage, les ajustements et les exports sont décomptés du temps réservé. Ces formules correspondent à un temps de travail, sans garantie de finalisation complète du projet dans ce créneau. Tout dépassement fait l’objet de votre accord préalable et d’un devis complémentaire.</p>
        <a className="button button-primary" href="/devis">Demander un devis</a>
      </section>
      <section className="time-offers podcast-offers" id="podcast" aria-labelledby="podcast-offers-title">
        <div className="option-intro"><p className="kicker">MONTAGE DE PODCAST VIDÉO</p><h3 id="podcast-offers-title">Votre podcast filmé, prêt à publier</h3><p>Pour les podcasts et émissions filmés : un épisode propre et rythmé pour YouTube, et des extraits verticaux pour faire connaître chaque épisode sur YouTube Shorts, Instagram Reels et TikTok.</p></div>
        <div className="time-offers-grid">
          <article><h4>Épisode — 250 € TTC</h4><p>Jusqu’à 60 min de rushes · 1 à 3 caméras synchronisées · coupes des blancs et des hésitations · son nettoyé et nivelé · intro et fin avec votre logo (fourni par vos soins) · 1 export horizontal 16:9.</p></article>
          <article><h4>Épisode + 3 extraits — 350 € TTC</h4><p>L’épisode complet, plus 3 extraits verticaux de 30 à 60 secondes, sous-titrés, prêts pour les réseaux sociaux.</p></article>
          <article><h4>Extrait supplémentaire — 35 € TTC</h4><p>Un extrait vertical de 30 à 60 secondes, sous-titré, tiré de votre épisode.</p></article>
          <article><h4>Podcast mensuel — 1 250 € TTC / mois</h4><p>4 épisodes et 12 extraits par mois · économisez 150 €/mois par rapport à 4 formules Épisode + 3 extraits (1 400 €).</p></article>
        </div>
        <p className="time-offers-terms">Au-delà de 60 min de rushes, un devis complémentaire vous est proposé avant tout dépassement. Finitions supplémentaires au tarif des options : miniature 75 €, étalonnage avancé 190 € ; titres de chapitres animés sur devis. Formule mensuelle : payée au début de chaque période, sans engagement, avec les mêmes règles de suivi et de report que les collaborations régulières.</p>
        <a className="button button-primary" href="/devis">Demander un devis</a>
      </section>
      {audience === "professionnel" && <section className="time-offers monthly-offers" aria-labelledby="monthly-offers-title">
        <div className="option-intro"><p className="kicker">COLLABORATIONS RÉGULIÈRES · PROFESSIONNELS</p><h3 id="monthly-offers-title">Un partenaire montage pour vos contenus réguliers</h3><p>Réservez un volume de journées consacré à vos projets et bénéficiez d’un tarif dégressif, d’un interlocuteur unique et d’un planning convenu à l’avance.</p></div>
        <div className="time-offers-grid monthly-offers-grid">
          {[
            { days: 4, hours: 32, price: "1 040", daily: 260, saving: 80, percent: "7,1", commitments: [{ months: 3, price: "1 020", daily: 255, saving: 100, percent: "8,9" }, { months: 6, price: "1 000", daily: 250, saving: 120, percent: "10,7" }] },
            { days: 8, hours: 64, price: "2 000", daily: 250, saving: 240, percent: "10,7", commitments: [{ months: 3, price: "1 960", daily: 245, saving: 280, percent: "12,5" }, { months: 6, price: "1 920", daily: 240, saving: 320, percent: "14,3" }] },
            { days: 12, hours: 96, price: "2 880", daily: 240, saving: 480, percent: "14,3", commitments: [{ months: 3, price: "2 820", daily: 235, saving: 540, percent: "16,1" }, { months: 6, price: "2 760", daily: 230, saving: 600, percent: "17,9" }] },
          ].map(offer => <article key={offer.days}><h4>{offer.days} jours par mois</h4><p>{offer.hours} heures de travail réservées</p><strong className="monthly-price">{offer.price} € TTC / mois</strong><p>Sans engagement · soit {offer.daily} € TTC par journée de 8 h</p><p className="monthly-saving">Économisez {offer.saving} €/mois · soit {offer.percent} %</p><div className="monthly-commitments" style={{ marginTop: 18, paddingTop: 14, borderTop: "1px solid rgba(255,255,255,.12)" }}>{offer.commitments.map(c => <p key={c.months} style={{ margin: "6px 0" }}><strong>Engagement {c.months} mois : {c.price} € TTC / mois</strong><br/>Soit {c.daily} € TTC par journée · économisez {c.saving} €/mois ({c.percent} %)</p>)}</div></article>)}
        </div>
        <p className="time-offers-terms">Économies calculées par rapport à des journées réservées à l’unité à 280 € TTC, pour le même volume de travail.</p>
        <p className="time-offers-terms"><strong>Paiement et durée.</strong> Le prix est payé au début de chaque période mensuelle, qui commence à la date fixée au devis, et réserve le volume d’heures indiqué. Sans engagement : renouvellement d’un commun accord. Avec un engagement de 3 ou 6 mois : tarif réduit et volume fixé pour toute la durée, facturation à chaque période ; en cas d’arrêt anticipé à votre demande, effectif à la fin de la période en cours, la réduction déjà obtenue vous est refacturée.</p>
        <p className="time-offers-terms"><strong>Compris dans le temps réservé.</strong> Préparation et dérushage, montage, titres et habillage simples, traitement de base de l’image et du son, sous-titres simples, corrections et exports, décomptés au quart d’heure. À titre indicatif, non contractuel : 4 jours, jusqu’à 8 vidéos courtes ou 1 à 2 vidéos de 3 à 5 min ; 8 jours, jusqu’à 16 vidéos courtes ou 3 à 4 vidéos de 3 à 5 min, plus 1 élément de motion design simple ; 12 jours, jusqu’à 24 vidéos courtes ou 5 à 6 vidéos de 3 à 5 min, plus 2 éléments de motion design simples.</p>
        <p className="time-offers-terms"><strong>Hors forfait, sur devis.</strong> Animation 3D (dès 450 €), animation 2D personnalisée (dès 420 €), motion design élaboré, ressources payantes (musiques, images, polices), voix off, traduction, remise des fichiers sources et livraison prioritaire.</p>
        <p className="time-offers-terms"><strong>Suivi et heures non utilisées.</strong> Un récapitulatif du temps utilisé et du temps restant vous est envoyé à chaque livraison et en fin de période. Jusqu’à 25 % du volume (1, 2 ou 3 journées selon la formule) peuvent être reportés sur la période suivante uniquement ; au-delà, les heures non utilisées sont perdues et ne sont pas remboursées. Si le retard vient de BG EDITWORKS, toutes les heures sont reportées ; s’il n’y a pas de suite, elles restent utilisables un mois de plus ou vous sont remboursées. Si vos fichiers ou vos retours arrivent en retard, le temps réservé non utilisé suit cette même règle de report. Tout dépassement nécessite votre accord préalable et est facturé au tarif horaire de votre formule.</p>
        <a className="button button-primary" href="/devis?collaboration=1">Parlons de votre collaboration</a>
      </section>}
      {home && <a className="text-link" href="/offres">Voir tous les tarifs <span>→</span></a>}
      </>}
      {show("options") && <>
      <div className="option-panel" id="options" data-reveal>
        <div className="option-intro"><p className="kicker">OPTIONS À LA CARTE</p><OptionHeading>Complétez votre montage.</OptionHeading><p>Tarifs TTC indicatifs ajoutés au forfait de base. Chaque option est confirmée dans le devis avant le démarrage. TVA non applicable, art. 293 B du CGI.</p></div>
        <div className="option-grid">{options.filter(([name]) => name !== "Livraison prioritaire").map(([name, price, note]) => <article key={name}><div><h4>{name}</h4><p>{note}</p></div><strong><small>À PARTIR DE · TTC</small>{price}</strong></article>)}</div>
        {(audience === "professionnel" || page === "options") && <div className="professional-options" data-reveal><div className="option-intro"><p className="kicker">POUR LES ENTREPRISES</p><OptionHeading>Options professionnelles.</OptionHeading><p>Des compléments pour diffuser votre contenu sur plusieurs canaux et respecter votre identité de marque.</p></div><div className="option-grid">{professionalOptions.map(([name, price, note]) => <article key={name}><div><h4>{name}</h4><p>{note}</p></div><strong><small>{price === "inclus" ? "DANS LE FORFAIT · TTC" : "À PARTIR DE · TTC"}</small>{price}</strong></article>)}</div></div>}
        {home && <a className="text-link" href="/options">Toutes les options <span>→</span></a>}
      </div>
      </>}
      <p className="pricing-note" data-reveal><strong>Prix affichés TTC.</strong> En raison de la franchise en base de TVA, le prix HT est égal au prix TTC : TVA non applicable, art. 293 B du CGI. Prestations réalisées à partir des fichiers fournis par le client. BG EDITWORKS est un studio indépendant de post-production et ne propose pas de tournage dans ces forfaits. Toute musique, police, image ou ressource payante nécessitant une licence est chiffrée séparément.</p>
      {show("offres") && <div className="conditions" data-reveal><p className="kicker">CONDITIONS DE COLLABORATION</p><div><p><b>Devis avant démarrage.</b> Le périmètre, le calendrier, les livrables et le tarif sont validés avant le début de la prestation.</p><p><b>Brief précis.</b> Pour l’animation 3D de base, le client fournit avant démarrage la référence, la durée, le format, les éléments graphiques et le résultat attendu. Une seule version est livrée.</p><p><b>Corrections encadrées.</b> Toute nouvelle version, changement de direction ou demande hors périmètre fait l’objet d’un complément après accord.</p><p><b>Paiement et droits.</b> L’échéancier, les éventuels acomptes et la cession des droits d’utilisation sont précisés dans le devis.</p></div></div>}
    </section>}

    {show("portfolio") && <section className="section work" id="portfolio">
      <div className="section-heading split" data-reveal><div><p className="kicker">03 — SÉLECTION</p><h2>Showreel<br/><em>BG EDITWORKS.</em></h2></div><p><strong>Portfolio en cours de construction.</strong> Sept réalisations, dont deux pour de vraies marques : montage vidéo, film de marque, film gastronomique, réels verticaux, motion design, animation 2D et film produit en 3D. Les projets de démonstration réalisés pour des marques fictives sont signalés comme tels.</p></div>
      <ul className="realisation-grid" aria-label="Réalisations du portfolio">{realisations.map(r => <li key={r.id} className="realisation"><a href={`#${r.id}`}><img src={r.image} alt={r.alt ?? ""} width={800} height={450} loading="lazy" /><p>{r.type}</p><span className="realisation-title">{r.title}</span></a></li>)}</ul>
      <article className="showreel-card" id="showreel" data-reveal><video className="showreel-video" controls preload="metadata" poster="/showreel-apercu.jpg" aria-label="Showreel BG EDITWORKS : compilation de démonstrations"><source src="/showreel.mp4" type="video/mp4"/>Votre navigateur ne prend pas en charge la vidéo.</video><div className="showreel-copy"><p className="kicker">SHOWREEL · MONTAGE & ANIMATION</p><h3>Donner du rythme à vos images.</h3><p>Exemple de compilation réunissant six identités animées, montées et enchaînées avec une transition en fondu et une bande-son dédiée.</p><div className="showreel-notes">{animationNotes.map(([title, text]) => <div key={title}><strong>{title}</strong><span>{text}</span></div>)}</div></div></article>
      <article className="showreel-card" id="totem-solaire" style={{ marginTop: 28 }} data-reveal><video className="showreel-video" controls preload="metadata" playsInline aria-label="Création événementielle TOTEM SOLAIRE" poster="/totem-solaire.jpg"><source src="/totem-solaire.mp4" type="video/mp4"/>Votre navigateur ne prend pas en charge la vidéo.</video><div className="showreel-copy"><p className="kicker">CRÉATION ÉVÉNEMENTIELLE · ÉLECTRO</p><h3>TOTEM SOLAIRE</h3><p>Une création audiovisuelle pour un événement électro, mêlant montage rythmé, ambiances immersives et habillage visuel.</p><div className="showreel-notes"><div><strong>Montage</strong><span>Sélection et enchaînement des plans, progression de l’ambiance et rythme sur la musique.</span></div><div><strong>Transitions</strong><span>Déformations, poussées de zoom et secousses ponctuelles pour accentuer les temps forts.</span></div><div><strong>Habillage</strong><span>Présentation de BG EDITWORKS en ouverture, titrage animé et intégration du logo TOTEM SOLAIRE.</span></div><div><strong>Colorimétrie</strong><span>Correction colorimétrique et étalonnage : harmonisation des plans et look cinématographique aux ombres bleu-vert et aux lumières orangées.</span></div><div><strong>Finition</strong><span>Montage et composition en 4K, avec une version optimisée pour la diffusion web.</span></div></div><p>Format horizontal · 1 min 35 s</p></div></article>

      <article className="showreel-card" id="arvelle" style={{ marginTop: 28 }} data-reveal><video className="showreel-video" controls preload="metadata" playsInline aria-label="Film produit 3D de l’enceinte ARVELLE" poster="/arvelle-affiche.jpg"><source src="/arvelle-film.mp4" type="video/mp4"/>Votre navigateur ne prend pas en charge la vidéo.</video><div className="showreel-copy"><p className="kicker">PROJET DE DÉMONSTRATION · MARQUE FICTIVE · FILM PRODUIT 3D</p><h3>ARVELLE, enceinte premium.</h3><p>Un film de lancement aux codes du luxe pour une enceinte haut de gamme : apparition dans l’ombre, orbite autour du produit, gros plans sur les matières, puis logo animé.</p><div className="showreel-notes"><div><strong>Branding</strong><span>Création de l’identité ARVELLE : symbole aux ondes concentriques et sphère dorée, logotype, logo animé en 3D.</span></div><div><strong>Modélisation 3D</strong><span>Produit modélisé dans Blender à partir d’un profil unique extrudé, chanfreins diamantés, socle en marbre noir et télécommande assortie.</span></div><div><strong>Matières & lumière</strong><span>Shading : aluminium champagne brossé et satiné, tissu acoustique texturé, marbre veiné. Éclairage studio sculpté : boîte à lumière à 45°, contre-jour, bandeau supérieur, drapeau noir.</span></div><div><strong>Caméra & animation</strong><span>Orbite en images clés adoucies, plans macro, mise au point glissante (rack focus) et profondeur de champ.</span></div><div><strong>Rendu</strong><span>Rendu Cycles en 4K 16 bits, débruitage, gestion des couleurs AgX.</span></div><div><strong>Montage & étalonnage</strong><span>Montage dans Premiere Pro, coupes calées sur les mesures de la musique, fondus au noir lissés, fondu au blanc vers le logo, étalonnage Lumetri plan par plan.</span></div><div><strong>Son & finition</strong><span>Extrait musical choisi et raccordé sur le rythme, niveau normalisé pour le web (−14 LUFS), export 4K et version optimisée pour le site.</span></div></div><p>Format horizontal · 3840 × 2160 (4K) · 33 secondes<br/>Outils : Blender, Premiere Pro, Media Encoder · Musique Pixabay · Création et post-production BG EDITWORKS</p></div></article>
      <article className="showreel-card" id="maison-aurele" style={{ marginTop: 28 }} data-reveal><video className="showreel-video" controls preload="metadata" playsInline aria-label="Film gastronomique Maison Aurèle : une entrée puis un dessert préparés en cuisine" poster="/maison-aurele-affiche.jpg"><source src="/maison-aurele-film.mp4" type="video/mp4"/>Votre navigateur ne prend pas en charge la vidéo.</video><div className="showreel-copy"><p className="kicker">PROJET DE DÉMONSTRATION · MARQUE FICTIVE · FILM GASTRONOMIQUE</p><h3>Maison Aurèle, table gastronomique.</h3><p>Un film d’ambiance pour un restaurant haut de gamme : la préparation d’une entrée, l’avocat garni, puis celle d’un dessert, la poire pochée aux fleurs, suivies dans l’ordre des gestes, du produit brut à l’assiette dressée. Sans voix off : la musique, trois phrases calligraphiées et la signature de la maison. Monté par un ancien chef, près de vingt ans en cuisine gastronomique : chaque geste arrive au bon moment, comme dans une vraie brigade.</p><div className="showreel-notes"><div><strong>Écriture & montage</strong><span>Sélection des plans d’un même chef pour garder un seul personnage, structure en deux plats (entrée puis dessert), coupes calées sur les accords de la musique, durées de plans variées et une respiration avant l’assiette finale.</span></div><div><strong>Ralenti</strong><span>Rushes 4K tournés à 50 images par seconde, lus à 50 % sur une timeline à 25 images par seconde : chaque image source devient une image du film, sans interpolation ni saccade.</span></div><div><strong>Étalonnage</strong><span>Étalonnage Lumetri en deux temps. D’abord la correction technique de chaque plan (exposition, balance des blancs, contraste, hautes lumières, noirs), contrôlée aux scopes. Ensuite un look sombre et chaud commun à tout le film, avec une saturation dosée et un vignettage discret. Les écarts de luminosité entre plans voisins ont été mesurés et lissés pour des raccords invisibles.</span></div><div><strong>Cadrage & mouvements</strong><span>Recadrages dans la source 4K pour isoler le produit, poussées lentes vers l’assiette en courbe en S (départ et arrivée adoucis), ouverture qui s’allume depuis le noir, fumée en surimpression légère sur le dessert fini.</span></div><div><strong>Titres animés</strong><span>Trois phrases (« Tout commence par le produit. », « Le temps, la justesse, le geste. », « Chaque assiette raconte une saison. ») en Monsieur La Doulaise, une calligraphie élégante : entrée en fondu, légère montée et défloutage, tenue lisible, sortie adoucie. Carton final : le nom apparaît, un trait doré s’ouvre sous lui, puis tout sort en cascade sur la dernière note.</span></div><div><strong>Son & finition</strong><span>Musique piano et cordes montée sur ses phrases, coda allongée pour finir sur une note tenue, automation du volume, niveau normalisé pour le web (−14 LUFS, crête sous −1 dBTP). Export 4K et version optimisée pour le site.</span></div></div><p>Format horizontal · 3840 × 2160 (4K), version web en 1080p · 47 secondes<br/>Outils : Premiere Pro, Media Encoder · Images Pexels (Oğuzhan Kara, cottonbro studio) · Musique Universfield (Pixabay) · Montage et post-production BG EDITWORKS</p></div></article>
      <article className="portfolio-video-card" id="sherbrooke" data-reveal><div className="portfolio-video-frame"><video controls preload="metadata" playsInline poster="/sherbrooke-apercu.jpg" aria-label="Réel du Marché de Noël de la Gare de Sherbrooke"><source src="/sherbrooke-reel.mp4" type="video/mp4"/>Votre navigateur ne prend pas en charge la vidéo.</video></div><div className="portfolio-video-copy"><p className="kicker">PROJET À LA DEMANDE D’UN CLIENT · FORMAT SOCIAL</p><h3>Marché de Noël de la Gare de Sherbrooke.</h3><p>Un réel réalisé à la demande du client à partir de ses images, pour restituer l’ambiance festive du marché dans un format vertical. Le client a apprécié le résultat.</p><div className="showreel-notes"><div><strong>Montage & cadrage</strong><span>Sélection des moments forts, remontage court et recadrage plan par plan au format vertical 9:16.</span></div><div><strong>Étalonnage</strong><span>Harmonisation des plans et travail des contrastes et des couleurs pour accompagner l’ambiance de Noël.</span></div><div><strong>Typographie & habillage</strong><span>Création de titres animés, intégration des dates et du logo, habillage dans l’univers visuel de l’événement.</span></div><div><strong>Rythme & son</strong><span>Adaptation du montage et des raccords à la musique fournie.</span></div></div><p>Format vertical · 1080 × 1920 · environ 15 secondes<br/>Images et musique fournies par le client · Post-production BG EDITWORKS</p></div></article>
      <article className="portfolio-video-card is-square" id="oop-cafes" data-reveal><div className="portfolio-video-frame"><video controls preload="metadata" playsInline poster="/oop-cafes-affiche.jpg" aria-label="Film de marque OOP’ Cafés de spécialité : le voyage du café, de la plantation à la tasse"><source src="/oop-cafes-film.mp4" type="video/mp4"/>Votre navigateur ne prend pas en charge la vidéo.</video></div><div className="portfolio-video-copy"><p className="kicker">ESSAI OFFERT À UNE MARQUE · FILM DE MARQUE · FORMAT SOCIAL</p><h3>OOP’ Cafés de spécialité, Bretagne.</h3><p>Un récit du grain à la tasse : plantation, cueillette, voyage, torréfaction, préparation à la maison, dégustation, jusqu’au sachet Le Visionnaire. Les vidéos et photos de la marque sont complétées par des plans libres de droits (plantation, torréfaction, dégustation) et unifiées par un étalonnage chaud. Ralentis sur les grains, lentes avancées de caméra, phrases animées en italique qui portent le récit : « Le temps d’une tasse, voyager jusqu’à son origine ». Logo redessiné puis animé (le tracé, la goutte), musique acoustique aux couleurs d’Amérique latine, coupes calées sur son rythme.</p><p>Contrairement aux films de démonstration du portfolio, celui-ci a été monté pour une vraie marque, à partir de ses images et de son logo.</p><p>Format carré · 1080 × 1080 · 45 secondes<br/>Images et logo fournis par la marque · Plans Pexels et Mixkit · Musique Pixabay · Post-production BG EDITWORKS</p></div></article>
      <article className="portfolio-video-card" id="lysandre-fils" data-reveal><div className="portfolio-video-frame"><video controls preload="metadata" playsInline poster="/lysandre-fils-affiche.jpg" aria-label="Réel publicitaire haute joaillerie Lysandre & Fils"><source src="/lysandre-fils-reel.mp4" type="video/mp4"/>Votre navigateur ne prend pas en charge la vidéo.</video></div><div className="portfolio-video-copy"><p className="kicker">PROJET DE DÉMONSTRATION · MARQUE FICTIVE · FORMAT SOCIAL</p><h3>Lysandre &amp; Fils, haute joaillerie.</h3><p>Un réel publicitaire de 30 secondes pour une maison de joaillerie fictive de Lausanne : une seule bague, mise en valeur comme sur une vitrine tournante, avec un récit qui accompagne le regard jusqu’aux coordonnées de la maison.</p><div className="showreel-notes"><div><strong>Montage & rythme</strong><span>Six plans longs ralentis par interpolation optique, fondus enchaînés et coupes calés sur les attaques de la musique.</span></div><div><strong>Étalonnage & retouche</strong><span>Noirs profonds, hautes lumières maîtrisées, or rose préservé ; gravure de marque d’origine floutée par masques.</span></div><div><strong>Typographie & récit</strong><span>Textes animés en Bodoni Moda synchronisés sur la musique, placés dans la zone sûre des réseaux, carte de fin avec coordonnées.</span></div><div><strong>Son</strong><span>Musique piano et violon, extrait choisi pour s’éteindre sur la carte de fin, niveau normalisé pour le web.</span></div></div><p>Format vertical · 2160 × 3840 (4K) · 30 secondes<br/>Images Pexels (Quang Viet Nguyen) · Musique Mixkit · Post-production BG EDITWORKS</p></div></article>
      <article className="portfolio-video-card" id="forge" data-reveal><div className="portfolio-video-frame"><video controls preload="metadata" playsInline poster="/forge-affiche.jpg" aria-label="Réel sport FORGE : un compteur de répétitions de 1 à l’infini, porté par quatorze transitions"><source src="/forge-film.mp4" type="video/mp4"/>Votre navigateur ne prend pas en charge la vidéo.</video></div><div className="portfolio-video-copy"><p className="kicker">PROJET DE DÉMONSTRATION · MARQUE FICTIVE · RÉEL SPORT</p><h3>FORGE, Ultimate Challenge.</h3><p>Pourquoi ce film : montrer le travail des transitions. Un réel de salle de sport vit de son énergie, et cette énergie se joue au moment où un plan passe au suivant. Ici, quatorze transitions construites sur mesure, toutes différentes, sont calées à l’image près sur la musique. Autour, tout le reste a été pensé pour les servir : une histoire, une typographie, un étalonnage et un son.</p><p>L’histoire, « Le compteur » : un nombre de répétitions qui grimpe de 1 à 999 au fil des exercices, marque une pause, puis bascule sur l’infini. Ouverture sur fond noir, « ICI, ZÉRO EXCUSE. » tapé à la machine, une frappe par lettre. Fin sur la signature FORGE et « ZÉRO EXCUSE. »</p><div className="showreel-notes"><div><strong>Transitions (le cœur du film)</strong><span>Quatorze transitions, chacune utilisée une seule fois : traînée fantôme, rampe de vitesse, rotation à 180° avec zoom, plongée en zoom avec ondulation, glissé rapide, zoom dans le visage, rebond vertical, passage à travers un disque de fonte, distorsion avec secousse, sujet qui arrive en gros plan, zoom arrière déformant, décor qui défile derrière un sujet fixe, sortie par l’œil. Une silhouette détourée découpe le plan suivant en contre-jour. Au drop, une coupe franche et une secousse, pour que le coup frappe sans artifice. Flou de mouvement sur chaque déplacement rapide, aucun bord noir.</span></div><div><strong>Calage sur la musique</strong><span>Tempo mesuré (105 BPM) et attaques repérées dans le son ; coupes et secousses calées sur les temps, à moins d’une image près. Respiration avant le drop, pause avant le 999.</span></div><div><strong>Effets réalistes</strong><span>Au 999, une vraie gerbe d’étincelles filmée est incrustée dans le plan. Les mots CHAQUE · RÉPÉTITION · COMPTE, le signe infini et FORGE apparaissent dans un glitch d’inversion à flou alterné, en noir et blanc.</span></div><div><strong>Typographie & titres</strong><span>Anton en acier brossé, avec relief et ombre portée. Compteur animé, mots plein écran, titre d’ouverture en machine à écrire et carton final : « ULTIMATE CHALLENGE » au-dessus de FORGE, entre deux traits d’acier qui s’ouvrent depuis le centre.</span></div><div><strong>Étalonnage cinéma</strong><span>D’abord la correction technique de chaque plan, puis un look commun : noirs denses, ombres froides. Les écarts entre plans voisins ont été mesurés et lissés.</span></div><div><strong>Son</strong><span>Musique « Dark Engine » d’Alex Kizenkov, montée sur ses phrases. Frappes de machine à écrire lettre par lettre, impacts, whooshes et tic-tac du compteur placés à l’image près. Niveau normalisé pour le web (−14 LUFS, crête sous −1 dBTP).</span></div></div><p>Format vertical · 1080 × 1920 · 69 secondes<br/>Images Mixkit · Musique Alex Kizenkov (Pixabay) · Étincelles filmées PremiumBeat · Montage et post-production BG EDITWORKS</p></div></article>
      {home && <a className="text-link" href="/portfolio">Voir le portfolio en détail <span>→</span></a>}
    </section>}

    {show("methode") && <section className="section process" id="methode">
      <div className="section-heading" data-reveal><p className="kicker">04 — PROCESSUS</p><h2>Simple. Clair.<br/><em>Maîtrisé.</em></h2></div>
      <div className="steps">{steps.map(step => <article key={step[0]} data-reveal><span>{step[0]}</span><h3>{step[1]}</h3><p>{step[2]}</p></article>)}</div>
      {home && <a className="text-link" href="/methode">La méthode en détail <span>→</span></a>}
    </section>}
    {page === "services" && <ServicesFaq />}
    {page === "methode" && <MethodFaq />}
    {page === "nievre" && <NievreContent />}

    {home && <>
    <section className="studio" id="studio">
      <div className="studio-visual" aria-hidden="true"><div className="monitor"><span>BG</span><i/><i/><i/></div><div className="desk"/></div>
      <div className="studio-copy" data-reveal><p className="kicker">05 — LE STUDIO</p><h2>Un interlocuteur.<br/><em>Une vision.</em></h2><p>BG EDITWORKS est un studio indépendant : votre projet est suivi de bout en bout par une seule personne, avec une communication directe et un soin constant.</p><p>La souplesse d’un indépendant, avec une méthode structurée et une exigence professionnelle.</p><a className="text-link" href="/a-propos">DÉCOUVRIR LE STUDIO <span>→</span></a> <a className="text-link" href="/monteur-video-nievre">MONTEUR VIDÉO DANS LA NIÈVRE <span>→</span></a></div>
    </section>

    <section className="section client-feedback" id="avis-clients" aria-labelledby="avis-clients-title">
      <p className="kicker">APRÈS LA LIVRAISON</p>
      <h2 id="avis-clients-title">VOTRE PROJET.<br/><em>VOTRE RETOUR.</em></h2>
      <p>Le résultat, les échanges, les points à améliorer : racontez votre expérience avec BG EDITWORKS.</p>
      <blockquote className="client-review" style={{margin:"28px 0 8px",padding:"26px 30px",maxWidth:760,border:"1px solid #ffffff20",borderLeft:"3px solid var(--red)",background:"#ffffff08"}}><p style={{margin:0,fontSize:18,lineHeight:1.7,color:"#ece9e6"}}>« Le travail a été fait rapidement et très bien fait. La communication a été fluide et la compréhension du projet a été instantanée. Je suis très satisfaite du service. »</p><div style={{marginTop:16,fontSize:12,letterSpacing:1,textTransform:"uppercase",color:"#a9a4a0"}}><b style={{color:"var(--red)"}}>Client BG EDITWORKS</b> · Montage vidéo pour les réseaux sociaux · Satisfaction 5/5</div></blockquote>
      <blockquote className="client-review" id="avis-oop-cafes" style={{margin:"20px 0 8px",padding:"26px 30px",maxWidth:760,border:"1px solid #ffffff20",borderLeft:"3px solid var(--red)",background:"#ffffff08"}}><p style={{margin:0,fontSize:18,lineHeight:1.7,color:"#ece9e6"}}>« Je trouve que c’est une très belle vidéo, surtout pour un premier essai. Il y a des éléments vraiment sympas, notamment les animations et les mouvements du logo. […] vous avez su rechercher et intégrer des images complémentaires de manière assez harmonieuse. […] Je pense qu’il y a un vrai potentiel et, si j’ai besoin de travailler sur de nouvelles vidéos à l’avenir, je ferai bien sûr appel à vous avec grand plaisir. Bravo pour votre travail et votre créativité. »</p><div style={{marginTop:16,fontSize:12,letterSpacing:1,textTransform:"uppercase",color:"#a9a4a0"}}><b style={{color:"var(--red)"}}>Carolina, OOP’ Cafés de spécialité</b> · Film de marque pour Instagram · <a href="/portfolio#oop-cafes" style={{color:"inherit"}}>Voir le film</a></div></blockquote>
      <a className="button button-primary" href="/feedback">Laisser un avis <span aria-hidden="true">↗</span></a>
      <p className="feedback-disclosure">Votre retour peut rester privé. Toute publication nécessite votre autorisation et une vérification de la prestation.</p>
    </section>
    </>}

    {page !== "nievre" && <section className="contact" id="contact">
      <p className="kicker" data-reveal>06 — CONTACT</p><h2 data-reveal>VOTRE PROCHAIN FILM<br/>COMMENCE <em>ICI.</em></h2>
      <div className="contact-row" data-reveal><div className="contact-details"><a className="phone" href="tel:+33614422782">06 14 42 27 82 <span>↗</span></a><a className="email" href="mailto:bgeditworks@gmail.com">bgeditworks@gmail.com <span>↗</span></a></div><div className="contact-actions"><a className="button button-primary" href="/devis">Devis en ligne</a><a className="button button-ghost" href="tel:+33614422782">Appeler le studio</a></div></div>
      <p className="contact-note">Disponible pour des collaborations à distance · France et pays francophones, anglophones et germanophones · en français, en anglais et en allemand</p>
    </section>}

    <footer><a className="brand" href="/"><span>BG</span><b>EDITWORKS</b></a><p>Studio indépendant de post-production<br/>Montage · Motion Design · Animation 2D et 3D<br/><a href="mailto:bgeditworks@gmail.com">bgeditworks@gmail.com</a></p><div><a href="/services">Services</a><a href="/offres">Particuliers</a><a href="/offres">Professionnels</a><a href="/options">Options</a><a href="/devis">Devis en ligne</a><a href="/#contact">Contact</a><a href="/feedback">Avis clients</a><a href="/monteur-video-nievre">Monteur vidéo dans la Nièvre</a><a href={englishEquivalent[page ?? "home"]} hrefLang="en" lang="en">English version</a><a href={germanEquivalent[page ?? "home"]} hrefLang="de" lang="de">Deutsche Version</a><a href="/mentions-legales">Mentions légales</a></div><small>© 2026 Bertrand Paul Emmanuel GEORGES EI — BG EDITWORKS</small></footer>
  </main>;
}
