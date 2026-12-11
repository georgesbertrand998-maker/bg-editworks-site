export type PageKey = "services" | "offres" | "options" | "portfolio" | "methode" | "nievre";

type Intro = { kicker: string; title: [string, string]; paragraphs: string[]; links: [string, string][] };

const intros: Record<PageKey, Intro> = {
  services: {
    kicker: "SERVICES",
    title: ["Montage vidéo professionnel,", "de vos rushes à la publication."],
    paragraphs: [
      "Vous m’envoyez vos images, je vous rends une vidéo prête à publier : vidéos YouTube, formats courts pour Shorts, Reels et TikTok, interviews, podcasts filmés, vidéos d’entreprise et films produit.",
      "Chaque montage peut être complété par des sous-titres, un étalonnage, un nettoyage du son et des animations en motion design, en 2D ou en 3D. Je peux aussi préparer, en option, les versions 16:9 pour YouTube et 9:16 pour les réseaux sociaux, en recadrant chaque plan pour que le sujet reste lisible.",
      "Tout se fait à distance, à partir des fichiers que vous me confiez : BG EDITWORKS est un studio de post-production et ne propose pas de tournage.",
    ],
    links: [["Voir les tarifs", "/offres"], ["Voir le portfolio", "/portfolio"], ["Faire mon devis", "/devis"]],
  },
  offres: {
    kicker: "OFFRES & TARIFS",
    title: ["Tarifs du", "montage vidéo."],
    paragraphs: [
      "Les prix sont affichés : à l’heure (40 € TTC, 2 heures minimum), en pack de 5 heures (190 €) ou de 10 heures (360 €), à la demi-journée (150 €), à la journée (280 €), au projet, en collaboration mensuelle, ou en formule de montage de podcast vidéo à partir de 250 € l’épisode.",
      "Chaque forfait indique ce qui est compris : volume de rushes, durée livrée, finitions et nombre de formats. Le devis confirme le prix et le délai avant le démarrage.",
    ],
    links: [["Options à la carte", "/options"], ["Comment se passe un projet", "/methode"], ["Construire mon devis", "/devis"]],
  },
  options: {
    kicker: "OPTIONS",
    title: ["Options pour votre", "montage vidéo."],
    paragraphs: [
      "Ajoutez à votre forfait ce dont votre vidéo a besoin : sous-titrage, format vertical ou carré supplémentaire, miniature, étalonnage avancé, nettoyage audio, motion design, animation 2D ou animation de logo en 3D.",
      "Chaque option a un prix de départ affiché et se confirme dans le devis, avant le démarrage. Vous pouvez aussi réserver du temps de montage à l’heure ou en pack.",
    ],
    links: [["Voir les forfaits", "/offres"], ["Faire mon devis", "/devis"]],
  },
  portfolio: {
    kicker: "PORTFOLIO",
    title: ["Portfolio :", "montages et animations."],
    paragraphs: [
      "Une sélection de réalisations : un réel pour un marché de Noël, une création pour un événement électro, un film produit en 3D, un film gastronomique pour un restaurant, un film de marque pour des cafés de spécialité, un réel pour une maison de joaillerie et une compilation de logos animés.",
      "Pour chaque projet, je détaille le travail fourni : montage, rythme, étalonnage, typographie, son et finition. Les démonstrations réalisées pour des marques fictives sont indiquées comme telles.",
    ],
    links: [["Voir les services", "/services"], ["Faire mon devis", "/devis"]],
  },
  methode: {
    kicker: "MÉTHODE",
    title: ["Ma méthode de travail,", "étape par étape."],
    paragraphs: [
      "Je monte vos vidéos à distance. Vous m’envoyez vos rushes par un lien de transfert (WeTransfer, Google Drive, Dropbox…), je vous renvoie un premier montage à commenter, puis la version finale aux bons formats.",
      "Vous avez un seul interlocuteur du premier message à la livraison, en français, en anglais ou en allemand. Le devis fixe le périmètre, le délai et les corrections avant le démarrage.",
    ],
    links: [["Voir les tarifs", "/offres"], ["Faire mon devis", "/devis"]],
  },
  nievre: {
    kicker: "COSNE-COURS-SUR-LOIRE · NIÈVRE",
    title: ["Monteur vidéo à Cosne-Cours-sur-Loire", "et dans la Nièvre."],
    paragraphs: [
      "Je m’appelle Bertrand Georges et je dirige BG EDITWORKS, un studio indépendant de montage vidéo et de motion design installé à Cosne-Cours-sur-Loire. J’aide les entreprises, les artisans, les commerçants, les créateurs et les formateurs à transformer leurs images en vidéos claires, rythmées et prêtes à publier, que ce soit pour YouTube, Instagram, TikTok, LinkedIn ou un site internet.",
      "Avant le montage, j’ai passé près de vingt ans en cuisine. J’y ai appris la précision, le respect des délais et le goût du travail bien fini. C’est exactement ce que j’applique aujourd’hui à vos vidéos.",
      "Je suis installé dans la Nièvre, mais je ne travaille pas que dans la Nièvre : tout se fait à distance, pour des clients en France et dans tous les pays où l’on parle français, anglais ou allemand.",
    ],
    links: [["Faire mon devis", "/devis"], ["Voir le portfolio", "/portfolio"]],
  },
};

export function PageIntro({ page }: { page: PageKey }) {
  const intro = intros[page];
  return <section className="page-intro">
    <p className="kicker">{intro.kicker}</p>
    <h1>{intro.title[0]}<br/><em>{intro.title[1]}</em></h1>
    {intro.paragraphs.map(p => <p key={p.slice(0, 24)}>{p}</p>)}
    <div className="page-intro-links">{intro.links.map(([label, href]) => <a key={href} className="text-link" href={href}>{label} <span>→</span></a>)}</div>
  </section>;
}

const methodFaq: [string, React.ReactNode][] = [
  ["Comment vous envoyer mes rushes ?", "Par un lien de transfert (WeTransfer, Google Drive, Dropbox…). Vous gardez vos fichiers d’origine ; je travaille sur une copie."],
  ["Quel est le délai de livraison ?", "Le délai dépend de la durée et de la complexité du projet ; il est fixé avec vous dans le devis, avant le démarrage."],
  ["Des corrections sont-elles prévues ?", "Oui, les corrections sont prévues dans le devis. Vous commentez le premier montage, je l’ajuste, puis je livre la version finale."],
  ["Pouvez-vous livrer une même vidéo en horizontal et en vertical ?", "Oui, en option (95 € par format supplémentaire). Je prépare les versions 16:9 pour YouTube et 9:16 pour Shorts, Reels et TikTok, en recadrant chaque plan pour que le sujet reste lisible."],
  ["Travaillez-vous uniquement dans la Nièvre ?", <>Non. Je suis <a href="/monteur-video-nievre">monteur vidéo à Cosne-Cours-sur-Loire</a>, mais tout se fait à distance : je travaille pour des clients en France et dans tous les pays où l’on parle français, anglais ou allemand.</>],
];

export function Faq({ items, title = "Questions fréquentes" }: { items: [string, React.ReactNode][]; title?: string }) {
  return <section className="section page-faq" aria-labelledby="faq-title">
    <p className="kicker">FAQ</p>
    <h2 id="faq-title">{title}</h2>
    <div className="page-faq-list">{items.map(([q, a]) => <article key={q}><h3>{q}</h3><p>{a}</p></article>)}</div>
  </section>;
}

export function MethodFaq() { return <Faq items={methodFaq} />; }

const servicesFaq: [string, React.ReactNode][] = [
  ["Pour qui montez-vous des vidéos ?", <>Pour les entreprises, les marques, les artisans, les commerçants, les créateurs, les coachs et les formateurs, ainsi que pour les particuliers qui veulent un film propre à partir de leurs images. Je suis installé dans la Nièvre : voir la page <a href="/monteur-video-nievre">monteur vidéo à Cosne-Cours-sur-Loire</a>.</>],
  ["Faites-vous le tournage ?", "Non. Je travaille à partir des images que vous m’envoyez : vidéos filmées au téléphone ou à la caméra, enregistrements d’écran, photos, logos et musiques dont vous avez les droits."],
  ["Ajoutez-vous des sous-titres ?", <>Oui, en option : des sous-titres lisibles et bien calés, pensés pour être lus sans le son. Le tarif figure sur la page <a href="/options">Options</a>.</>],
  ["Montez-vous des podcasts vidéo ?", <>Oui : épisode complet de 1 à 3 caméras synchronisées, son nettoyé, et extraits verticaux sous-titrés pour les réseaux. Les formules sont détaillées sur la page <a href="/offres">Offres</a>.</>],
  ["Proposez-vous du motion design et de l’animation de logo ?", "Oui : titres animés, habillage aux couleurs de votre marque, animation 2D et animation de logo en 3D, réalisés sur After Effects."],
];

export function ServicesFaq() { return <Faq items={servicesFaq} />; }

const nievreFaq: [string, React.ReactNode][] = [
  ["Y a-t-il un monteur vidéo à Cosne-Cours-sur-Loire ?", "Oui : BG EDITWORKS, le studio de Bertrand Georges, est installé à Cosne-Cours-sur-Loire et propose du montage vidéo, des formats courts et du motion design, à distance."],
  ["Faites-vous le tournage ?", "Non : je suis spécialisé dans le montage et l’animation, à partir de vos images."],
  ["Travaillez-vous avec des entreprises hors de la Nièvre ?", "Oui : tout se fait à distance, en France et dans tous les pays où l’on parle français, anglais ou allemand."],
  ["Combien coûte une vidéo pour les réseaux sociaux ?", <>Cela dépend de la durée et des finitions demandées. Les tarifs sont affichés sur la <a href="/offres">page Offres</a> (à partir de 40 € de l’heure, 2 heures minimum) et le <a href="/devis">devis en ligne</a> vous aide à chiffrer votre projet.</>],
  ["En combien de temps puis-je avoir ma vidéo ?", "Le délai dépend de la durée et de la complexité du projet ; il est fixé avec vous dans le devis, avant le démarrage."],
];

export function NievreContent() {
  return <>
    <section className="section local-page">
      <div className="local-block">
        <h2>Un monteur vidéo de la Nièvre, qui travaille à distance</h2>
        <p>Tous mes projets se font à distance : vous m’envoyez vos fichiers par un lien de transfert, et je vous renvoie un premier montage à commenter. Pas besoin de vous déplacer.</p>
        <p>Que vous soyez à Cosne-Cours-sur-Loire, à Pouilly-sur-Loire, à La Charité-sur-Loire, à Nevers, ailleurs en France ou dans un autre pays francophone, anglophone ou germanophone, tout se fait simplement : un échange par téléphone ou par message pour comprendre votre projet, puis l’envoi de vos fichiers.</p>
      </div>
      <div className="local-block">
        <h2>Ce que je fais pour les entreprises de la Nièvre</h2>
        <div className="local-grid">
          <article><h3>Vidéos pour les réseaux sociaux</h3><p>Reels Instagram, vidéos TikTok, Shorts YouTube : des formats verticaux courts, sous-titrés, pensés pour être regardés sans le son et pour retenir l’attention dès la première seconde. Idéal pour un commerce, un restaurant, un domaine viticole ou un artisan qui veut montrer son savoir-faire.</p></article>
          <article><h3>Vidéos de présentation et d’entreprise</h3><p>Présentation de votre activité, interview du dirigeant, témoignage client, coulisses de l’atelier : je construis un récit simple, avec une musique adaptée, des titres soignés et un son propre.</p></article>
          <article><h3>Montage YouTube</h3><p>Pour les créateurs et les formateurs qui publient régulièrement : dérushage, rythme, habillage, sous-titres, et une version courte pour les réseaux à partir de chaque vidéo longue.</p></article>
          <article><h3>Motion design et animation de logo</h3><p>Titres animés, bandeaux de présentation, habillage aux couleurs de votre marque, animation de logo en 2D ou en 3D : de quoi donner une identité reconnaissable à toutes vos vidéos.</p></article>
          <article><h3>Finitions : sous-titres, étalonnage, son</h3><p>Sous-titres lisibles et bien calés, couleurs harmonisées d’un plan à l’autre, voix nettoyée des bruits de fond : ce sont ces détails qui donnent une impression professionnelle.</p></article>
        </div>
        <p><a className="text-link" href="/services">Tous les services de montage <span>→</span></a></p>
      </div>
      <div className="local-block">
        <h2>Pour qui ?</h2>
        <p>Mes vidéos s’adressent à des profils très différents, avec la même exigence :</p>
        <ul className="local-list">
          <li>les commerçants et restaurateurs de Cosne-Cours-sur-Loire et des bords de Loire, qui veulent être plus visibles sur Instagram et Facebook ;</li>
          <li>les artisans et producteurs de la Nièvre et du Sancerrois, qui ont un savoir-faire à montrer ;</li>
          <li>les PME et agences de Bourgogne-Franche-Comté et du Centre-Val de Loire qui ont besoin d’un monteur fiable en renfort ;</li>
          <li>les créateurs, coachs et formateurs, en France comme à l’international, en français ou en anglais, qui publient chaque semaine.</li>
        </ul>
        <p>Mon expérience en cuisine me permet de comprendre très vite le métier des restaurateurs, des chefs et des producteurs : je sais ce qui fait envie dans une assiette et comment le montrer.</p>
      </div>
      <div className="local-block">
        <h2>Comment se passe un projet</h2>
        <ol className="local-steps">
          <li><b>Échange :</b> vous m’expliquez votre objectif, votre public et le format souhaité, par téléphone ou par message.</li>
          <li><b>Devis :</b> vous recevez une proposition claire, basée sur les <a href="/offres">tarifs affichés sur le site</a>.</li>
          <li><b>Envoi des rushes :</b> par un lien de transfert ; vous gardez vos originaux.</li>
          <li><b>Premier montage :</b> vous le commentez librement.</li>
          <li><b>Livraison :</b> la version finale, aux formats prévus au devis (horizontal, vertical, carré).</li>
        </ol>
        <p><a className="text-link" href="/methode">Voir la méthode en détail <span>→</span></a></p>
      </div>
      <div className="local-block">
        <h2>Pourquoi choisir un monteur indépendant local ?</h2>
        <p>Avec BG EDITWORKS, vous avez un seul interlocuteur du premier message à la livraison. Pas d’intermédiaire, pas de sous-traitance : c’est moi qui monte vos vidéos. Les tarifs sont publics et le délai est fixé dans le devis. Pour une entreprise de la Nièvre, c’est aussi un monteur installé dans le département, joignable directement.</p>
        <p><a className="text-link" href="/a-propos">Découvrir le studio <span>→</span></a></p>
      </div>
    </section>
    <Faq items={nievreFaq} />
    <section className="section local-cta">
      <h2>Vous avez des images qui dorment sur votre téléphone ? <em>Parlons-en.</em></h2>
      <p>Faites votre devis en ligne, ou écrivez-moi directement.</p>
      <div className="hero-actions"><a className="button button-primary" href="/devis">Faire mon devis <span>↘</span></a><a className="button button-ghost" href="/portfolio">Voir le portfolio</a><a className="button button-ghost" href="tel:+33614422782">06 14 42 27 82</a></div>
      <p><a href="mailto:bgeditworks@gmail.com">bgeditworks@gmail.com</a></p>
    </section>
  </>;
}
