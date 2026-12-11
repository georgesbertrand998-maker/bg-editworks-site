export type PageKeyDe = "services" | "pricing" | "options" | "portfolio" | "process";

export const QUOTE_MAILTO_DE = "mailto:bgeditworks@gmail.com?subject=Angebotsanfrage";

type Intro = { kicker: string; title: [string, string]; paragraphs: string[]; links: [string, string][] };

const intros: Record<PageKeyDe, Intro> = {
  services: {
    kicker: "LEISTUNGEN",
    title: ["Professioneller Videoschnitt,", "von Ihrem Material bis zur Veröffentlichung."],
    paragraphs: [
      "Sie schicken mir Ihr Videomaterial, ich schicke Ihnen ein veröffentlichungsfertiges Video zurück: YouTube-Videos, Kurzformate für Shorts, Reels und TikTok, Interviews, gefilmte Podcasts, Unternehmensvideos und Produktfilme.",
      "Jeder Schnitt lässt sich um Untertitel, Farbkorrektur, Tonbearbeitung und Motion Design in 2D oder 3D ergänzen. Als Option erstelle ich auch 16:9-Versionen für YouTube und 9:16-Versionen für soziale Netzwerke und passe dabei jede Einstellung so an, dass das Motiv klar im Bild bleibt.",
      "Alles geschieht aus der Ferne, auf Grundlage der Dateien, die Sie mir anvertrauen: BG EDITWORKS ist ein Postproduktionsstudio und bietet keine Dreharbeiten an.",
    ],
    links: [["Preise ansehen", "/de/preise"], ["Portfolio ansehen", "/de/portfolio"], ["Angebot anfragen", QUOTE_MAILTO_DE]],
  },
  pricing: {
    kicker: "PAKETE & PREISE",
    title: ["Preise für", "Videoschnitt."],
    paragraphs: [
      "Alle Preise sind transparent angegeben: pro Stunde (40 €, mindestens 2 Stunden), als vorausbezahltes Paket mit 5 Stunden (190 €) oder 10 Stunden (360 €), pro halben Tag (150 €) oder ganzen Tag (280 €), pro Projekt, als monatliche Zusammenarbeit oder als Videopodcast-Paket ab 250 € pro Folge.",
      "Jedes Paket nennt, was enthalten ist: Umfang des Rohmaterials, Länge des fertigen Videos, Feinschliff und Anzahl der Formate. Das Angebot bestätigt Preis und Zeitrahmen vor Arbeitsbeginn.",
    ],
    links: [["Optionen", "/de/optionen"], ["So läuft ein Projekt ab", "/de/ablauf"], ["Angebot anfragen", QUOTE_MAILTO_DE]],
  },
  options: {
    kicker: "OPTIONEN",
    title: ["Optionen für Ihren", "Videoschnitt."],
    paragraphs: [
      "Ergänzen Sie Ihr Paket um das, was Ihr Video braucht: Untertitel, ein zusätzliches Hoch- oder Quadratformat, ein Vorschaubild, erweiterte Farbkorrektur, Tonbearbeitung, Motion Design, 2D-Animation oder eine 3D-Logoanimation.",
      "Jede Option hat einen angegebenen Einstiegspreis und wird vor Arbeitsbeginn im Angebot bestätigt. Sie können Schnittzeit auch stundenweise oder als vorausbezahltes Paket buchen.",
    ],
    links: [["Pakete ansehen", "/de/preise"], ["Angebot anfragen", QUOTE_MAILTO_DE]],
  },
  portfolio: {
    kicker: "PORTFOLIO",
    title: ["Portfolio:", "Schnitte und Animationen."],
    paragraphs: [
      "Eine Auswahl an Arbeiten: ein Reel für einen Weihnachtsmarkt, ein Film für eine Veranstaltung mit elektronischer Musik, ein 3D-Produktfilm, ein Gastronomiefilm für ein Restaurant, ein Markenfilm für eine Spezialitätenkaffee-Rösterei, ein Reel für ein Schmuckhaus und eine Zusammenstellung animierter Logos.",
      "Zu jedem Projekt beschreibe ich die geleistete Arbeit: Schnitt, Rhythmus, Farbkorrektur, Typografie, Ton und Feinschliff. Demonstrationsprojekte für fiktive Marken sind als solche gekennzeichnet.",
    ],
    links: [["Leistungen ansehen", "/de/leistungen"], ["Angebot anfragen", QUOTE_MAILTO_DE]],
  },
  process: {
    kicker: "ABLAUF",
    title: ["So arbeite ich,", "Schritt für Schritt."],
    paragraphs: [
      "Ich schneide Ihre Videos aus der Ferne. Sie schicken mir Ihr Material über einen Link zur Dateiübertragung (WeTransfer, Google Drive, Dropbox…), ich sende Ihnen einen ersten Schnitt zum Kommentieren und danach die fertige Version in den passenden Formaten.",
      "Vom ersten Kontakt bis zur Lieferung haben Sie einen einzigen Ansprechpartner, auf Deutsch, Französisch oder Englisch. Das Angebot legt Umfang, Zeitrahmen und Korrekturen vor Arbeitsbeginn fest.",
    ],
    links: [["Preise ansehen", "/de/preise"], ["Angebot anfragen", QUOTE_MAILTO_DE]],
  },
};

export function PageIntroDe({ page }: { page: PageKeyDe }) {
  const intro = intros[page];
  return <section className="page-intro">
    <p className="kicker">{intro.kicker}</p>
    <h1>{intro.title[0]}<br/><em>{intro.title[1]}</em></h1>
    {intro.paragraphs.map(p => <p key={p.slice(0, 24)}>{p}</p>)}
    <div className="page-intro-links">{intro.links.map(([label, href]) => <a key={label} className="text-link" href={href}>{label} <span>→</span></a>)}</div>
  </section>;
}

function FaqDe({ items }: { items: [string, React.ReactNode][] }) {
  return <section className="section page-faq" aria-labelledby="faq-title">
    <p className="kicker">FAQ</p>
    <h2 id="faq-title">Häufige Fragen</h2>
    <div className="page-faq-list">{items.map(([q, a]) => <article key={q}><h3>{q}</h3><p>{a}</p></article>)}</div>
  </section>;
}

const processFaq: [string, React.ReactNode][] = [
  ["Wie schicke ich Ihnen mein Material?", "Über einen Link zur Dateiübertragung (WeTransfer, Google Drive, Dropbox…). Sie behalten Ihre Originaldateien; ich arbeite mit einer Kopie."],
  ["Wie lange dauert die Lieferung?", "Das hängt von der Länge und der Komplexität des Projekts ab; der Zeitrahmen wird vor Arbeitsbeginn im Angebot mit Ihnen vereinbart."],
  ["Sind Korrekturen inbegriffen?", "Ja, die Korrekturen sind im Angebot festgelegt. Sie kommentieren den ersten Schnitt, ich passe ihn an und liefere dann die fertige Version."],
  ["Können Sie dasselbe Video im Quer- und im Hochformat liefern?", "Ja, als Option (95 € pro zusätzlichem Format). Ich erstelle 16:9-Versionen für YouTube und 9:16-Versionen für Shorts, Reels und TikTok und passe jede Einstellung so an, dass das Motiv klar im Bild bleibt."],
  ["Arbeiten Sie nur in Frankreich?", "Nein. Mein Studio liegt in Cosne-Cours-sur-Loire in Frankreich, aber alles geschieht aus der Ferne: Ich arbeite für Kunden in Frankreich und in allen französisch-, englisch- und deutschsprachigen Ländern."],
];

export function ProcessFaqDe() { return <FaqDe items={processFaq} />; }

const servicesFaq: [string, React.ReactNode][] = [
  ["Für wen schneiden Sie Videos?", "Für Unternehmen, Marken, Handwerksbetriebe, Geschäfte, Creator, Coaches und Trainer sowie für Privatpersonen, die aus ihrem eigenen Material einen sauberen Film machen möchten."],
  ["Übernehmen Sie auch die Dreharbeiten?", "Nein. Ich arbeite mit dem Material, das Sie mir schicken: Videos vom Smartphone oder von der Kamera, Bildschirmaufnahmen, Fotos, Logos und Musik, für die Sie die Rechte besitzen."],
  ["Fügen Sie Untertitel hinzu?", <>Ja, als Option: klare, gut getimte Untertitel, die auch ohne Ton lesbar sind. Der Preis steht auf der Seite <a href="/de/optionen">Optionen</a>.</>],
  ["Schneiden Sie Videopodcasts?", <>Ja: komplette Folgen mit 1 bis 3 synchronisierten Kameras, bearbeitetem Ton und untertitelten Hochformat-Clips für soziale Netzwerke. Die Pakete finden Sie auf der Seite <a href="/de/preise">Preise</a>.</>],
  ["Bieten Sie Motion Design und Logoanimation an?", "Ja: animierte Titel, Grafiken in Ihren Markenfarben, 2D-Animation und 3D-Logoanimation, erstellt in After Effects und Blender."],
];

export function ServicesFaqDe() { return <FaqDe items={servicesFaq} />; }
