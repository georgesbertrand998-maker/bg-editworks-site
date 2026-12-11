export type PageKeyEn = "services" | "pricing" | "options" | "portfolio" | "process";

export const QUOTE_MAILTO = "mailto:bgeditworks@gmail.com?subject=Quote%20request";

type Intro = { kicker: string; title: [string, string]; paragraphs: string[]; links: [string, string][] };

const intros: Record<PageKeyEn, Intro> = {
  services: {
    kicker: "SERVICES",
    title: ["Professional video editing,", "from your footage to publication."],
    paragraphs: [
      "You send me your footage, I send you back a video that’s ready to publish: YouTube videos, short-form content for Shorts, Reels and TikTok, interviews, filmed podcasts, corporate videos and product films.",
      "Every edit can be completed with subtitles, colour grading, audio clean-up and motion design, in 2D or 3D. As an add-on, I can also prepare 16:9 versions for YouTube and 9:16 versions for social media, reframing each shot so the subject stays clear.",
      "Everything is done remotely, from the files you entrust to me: BG EDITWORKS is a post-production studio and does not offer filming.",
    ],
    links: [["See the rates", "/en/pricing"], ["See the portfolio", "/en/portfolio"], ["Request a quote", QUOTE_MAILTO]],
  },
  pricing: {
    kicker: "PACKAGES & RATES",
    title: ["Video editing", "rates."],
    paragraphs: [
      "All prices are shown upfront: by the hour (€40, 2-hour minimum), in prepaid packs of 5 hours (€190) or 10 hours (€360), by the half-day (€150) or full day (€280), per project, as a monthly collaboration, or as a video podcast package from €250 per episode.",
      "Each package states what is included: amount of footage, delivered length, finishing and number of formats. The quote confirms the price and the timeframe before work begins.",
    ],
    links: [["Add-ons", "/en/options"], ["How a project works", "/en/process"], ["Request a quote", QUOTE_MAILTO]],
  },
  options: {
    kicker: "ADD-ONS",
    title: ["Add-ons for your", "video edit."],
    paragraphs: [
      "Add whatever your video needs to your package: subtitles, an extra vertical or square format, a thumbnail, advanced colour grading, audio clean-up, motion design, 2D animation or a 3D logo animation.",
      "Each add-on has a published starting price and is confirmed in the quote before work begins. You can also book editing time by the hour or in prepaid packs.",
    ],
    links: [["See the packages", "/en/pricing"], ["Request a quote", QUOTE_MAILTO]],
  },
  portfolio: {
    kicker: "PORTFOLIO",
    title: ["Portfolio:", "edits and animations."],
    paragraphs: [
      "A selection of work: a reel for a Christmas market, a film for an electronic music event, a 3D product film, a fine-dining film for a restaurant, a brand film for a specialty coffee roaster, a reel for a jewellery house and a compilation of animated logos.",
      "For each project, I describe the work involved: editing, pacing, colour grading, typography, sound and finishing. Demonstration projects made for fictional brands are labelled as such.",
    ],
    links: [["See the services", "/en/services"], ["Request a quote", QUOTE_MAILTO]],
  },
  process: {
    kicker: "PROCESS",
    title: ["How I work,", "step by step."],
    paragraphs: [
      "I edit your videos remotely. You send me your footage via a file-transfer link (WeTransfer, Google Drive, Dropbox…), I send you a first edit to comment on, then the final version in the right formats.",
      "You deal with one person from the first message to delivery, in French, English or German. The quote sets out the scope, the timeframe and the revisions before work begins.",
    ],
    links: [["See the rates", "/en/pricing"], ["Request a quote", QUOTE_MAILTO]],
  },
};

export function PageIntroEn({ page }: { page: PageKeyEn }) {
  const intro = intros[page];
  return <section className="page-intro">
    <p className="kicker">{intro.kicker}</p>
    <h1>{intro.title[0]}<br/><em>{intro.title[1]}</em></h1>
    {intro.paragraphs.map(p => <p key={p.slice(0, 24)}>{p}</p>)}
    <div className="page-intro-links">{intro.links.map(([label, href]) => <a key={label} className="text-link" href={href}>{label} <span>→</span></a>)}</div>
  </section>;
}

function FaqEn({ items }: { items: [string, React.ReactNode][] }) {
  return <section className="section page-faq" aria-labelledby="faq-title">
    <p className="kicker">FAQ</p>
    <h2 id="faq-title">Frequently asked questions</h2>
    <div className="page-faq-list">{items.map(([q, a]) => <article key={q}><h3>{q}</h3><p>{a}</p></article>)}</div>
  </section>;
}

const processFaq: [string, React.ReactNode][] = [
  ["How do I send you my footage?", "Via a file-transfer link (WeTransfer, Google Drive, Dropbox…). You keep your original files; I work on a copy."],
  ["How long does delivery take?", "It depends on the length and complexity of the project; the timeframe is agreed with you in the quote, before work begins."],
  ["Are revisions included?", "Yes, revisions are set out in the quote. You comment on the first edit, I adjust it, then I deliver the final version."],
  ["Can you deliver the same video in landscape and portrait?", "Yes, as an add-on (€95 per extra format). I prepare 16:9 versions for YouTube and 9:16 versions for Shorts, Reels and TikTok, reframing each shot so the subject stays clear."],
  ["Do you only work in France?", "No. I am based in Cosne-Cours-sur-Loire, in France, but everything is done remotely: I work with clients in France and in all French-, English- and German-speaking countries."],
];

export function ProcessFaqEn() { return <FaqEn items={processFaq} />; }

const servicesFaq: [string, React.ReactNode][] = [
  ["Who do you edit videos for?", "For businesses, brands, craftspeople, shops, creators, coaches and trainers, as well as individuals who want a clean film made from their own footage."],
  ["Do you do the filming?", "No. I work from the footage you send me: videos shot on a phone or a camera, screen recordings, photos, logos and music you hold the rights to."],
  ["Do you add subtitles?", <>Yes, as an add-on: clear, well-timed subtitles designed to be read with the sound off. The price is on the <a href="/en/options">Add-ons</a> page.</>],
  ["Do you edit video podcasts?", <>Yes: full episodes with 1 to 3 synchronised cameras, cleaned-up sound, and subtitled vertical clips for social media. The packages are detailed on the <a href="/en/pricing">Rates</a> page.</>],
  ["Do you offer motion design and logo animation?", "Yes: animated titles, graphics in your brand colours, 2D animation and 3D logo animation, made in After Effects and Blender."],
];

export function ServicesFaqEn() { return <FaqEn items={servicesFaq} />; }
