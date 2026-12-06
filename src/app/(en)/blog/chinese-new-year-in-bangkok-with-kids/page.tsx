import type { Metadata } from "next";
import Link from "next/link";
import { og, SITE } from "@/lib/seo";
import FestiveFinder, { Meter } from "@/components/ui/FestiveFinder";
import { daysUntil, itemListJsonLd } from "@/lib/festive";
import {
  BY_AGE,
  CHECKED,
  CNY_DAY,
  CNY_PATH,
  CNY_SHARE_IMAGE,
  CNY_YEAR,
  CROWD_METER,
  FAQ,
  LAST_YEAR,
  MAKE_STEPS,
  PLACES,
  PLACE_GROUPS,
  PLACE_TOGGLES,
  SAFETY_TIPS,
  TRADITIONS,
} from "@/lib/cny";

// Re-render every 6 hours so the countdown stays right.
export const revalidate = 21600;

const TITLE = "Chinese New Year 2027 in Bangkok with Kids: Family Guide";
const DESCRIPTION = `Chinese New Year ${CNY_YEAR} in Bangkok with kids: ${PLACES.length} places for lion dances, lights and street food rated by crowd, what the traditions mean and how to make red envelopes and lanterns.`;
const OG_IMAGE = `${SITE}${CNY_SHARE_IMAGE}`;
const URL = `${SITE}${CNY_PATH}`;
const PUBLISHED = "2026-12-06T09:00:00+07:00";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "chinese new year bangkok",
    "chinese new year 2027 bangkok",
    "chinese new year bangkok with kids",
    "chinese new year in bangkok 2027",
    "yaowarat chinese new year",
    "lion dance bangkok",
    "chinese new year events bangkok",
    "red envelope angpao thailand",
    "trut chin 2027",
  ],
  alternates: { canonical: CNY_PATH },
  openGraph: {
    ...og({ title: TITLE, description: DESCRIPTION, path: CNY_PATH, type: "article", image: OG_IMAGE }),
    publishedTime: PUBLISHED,
  } as Metadata["openGraph"],
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: OG_IMAGE, alt: "Chinese New Year 2027 in Bangkok family guide: lion dances, lights and street food for kids, rated by crowd" }],
  },
};

const RED = "#8f1621";
const GOLD = "#d9a21b";

const JUMP = [
  { href: "#where", label: "Where to go", icon: "🏮" },
  { href: "#yaowarat", label: "Yaowarat", icon: "🏙️" },
  { href: "#traditions", label: "Traditions", icon: "🧧" },
  { href: "#by-age", label: "By age", icon: "👨‍👩‍👧" },
  { href: "#make", label: "Make it", icon: "✂️" },
  { href: "#tips", label: "Tips", icon: "🧭" },
  { href: "#faq", label: "FAQ", icon: "❓" },
];

const fmt = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

function SectionHead({ eyebrow, title, intro, id, dark }: { eyebrow: string; title: string; intro?: string; id?: string; dark?: boolean }) {
  return (
    <div className="mb-6 max-w-2xl">
      <p className={`text-xs font-bold uppercase tracking-widest ${dark ? "text-[#d9a21b]" : "text-[#a8720a]"}`}>{eyebrow}</p>
      <h2 id={id} className={`mt-2 font-heading text-2xl font-bold md:text-3xl ${dark ? "text-white" : "text-[#8f1621]"}`}>
        {title}
      </h2>
      {intro && <p className={`mt-3 leading-relaxed ${dark ? "text-white/80" : "text-neutral-700"}`}>{intro}</p>}
    </div>
  );
}

/** A row of hanging lanterns, decorative. */
function Lanterns() {
  const lanterns = [
    { x: 120, y: 0, len: 70, s: 1 },
    { x: 330, y: 0, len: 130, s: 0.8 },
    { x: 560, y: 0, len: 90, s: 1.1 },
    { x: 790, y: 0, len: 150, s: 0.85 },
    { x: 940, y: 0, len: 60, s: 0.7 },
  ];
  return (
    <svg aria-hidden="true" viewBox="0 0 1000 400" preserveAspectRatio="xMidYMin slice" className="pointer-events-none absolute inset-0 h-full w-full">
      {lanterns.map((l) => (
        <g key={l.x} transform={`translate(${l.x} 0)`} opacity="0.55">
          <line x1="0" y1="0" x2="0" y2={l.len} stroke="#d9a21b" strokeWidth="2" />
          <g transform={`translate(0 ${l.len}) scale(${l.s})`}>
            <rect x="-6" y="0" width="12" height="8" fill="#d9a21b" />
            <ellipse cx="0" cy="38" rx="34" ry="32" fill="#c4202e" />
            <ellipse cx="0" cy="38" rx="16" ry="32" fill="none" stroke="#e8505b" strokeWidth="2" />
            <rect x="-10" y="68" width="20" height="7" fill="#d9a21b" />
            <line x1="0" y1="75" x2="0" y2="105" stroke="#d9a21b" strokeWidth="2" />
            <circle cx="0" cy="108" r="4" fill="#d9a21b" />
          </g>
        </g>
      ))}
    </svg>
  );
}

export default function ChineseNewYearGuidePage() {
  const days = daysUntil(CNY_DAY);
  const countdown =
    days > 1 ? `${days} sleeps to New Year` : days === 1 ? "Tomorrow!" : days === 0 ? "It's today!" : `See you in ${CNY_YEAR + 1}`;
  const confirmedCount = PLACES.filter((p) => p.confirmed).length;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: TITLE,
    description: DESCRIPTION,
    image: [OG_IMAGE],
    datePublished: PUBLISHED,
    dateModified: `${CHECKED}T09:00:00+07:00`,
    author: { "@type": "Organization", name: "BKK Families", url: SITE },
    publisher: { "@type": "Organization", name: "BKK Families", url: SITE },
    mainEntityOfPage: { "@type": "WebPage", "@id": URL },
    about: [{ "@type": "Thing", name: "Chinese New Year" }, { "@type": "Place", name: "Bangkok, Thailand" }],
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE}/blog` },
      { "@type": "ListItem", position: 3, name: "Chinese New Year in Bangkok with Kids", item: URL },
    ],
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };
  const eventList = itemListJsonLd(`Chinese New Year ${CNY_YEAR} in Bangkok: family events`, PLACES, OG_IMAGE);

  return (
    <>
      {[articleJsonLd, breadcrumbJsonLd, faqJsonLd, ...(eventList ? [eventList] : [])].map((ld, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      ))}

      {/* HERO */}
      <header className="relative overflow-hidden px-4 pb-14 pt-10 text-white md:pb-20" style={{ background: `radial-gradient(ellipse at 85% 10%, #b3202e 0%, ${RED} 55%, #5a0c14 100%)` }}>
        <Lanterns />
        <div className="relative mx-auto max-w-4xl">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs text-white/70">
            <Link href="/" className="hover:text-[#d9a21b]">Home</Link>
            <span className="mx-1.5">/</span>
            <Link href="/blog" className="hover:text-[#d9a21b]">Blog</Link>
            <span className="mx-1.5">/</span>
            <span>Chinese New Year in Bangkok</span>
          </nav>
          <p className="inline-block rounded-full bg-[#d9a21b] px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-[#5a0c14]">
            Saturday 6 February {CNY_YEAR}
          </p>
          <h1 className="mt-4 font-heading text-4xl font-bold leading-tight md:text-6xl">
            Chinese New Year in Bangkok <span className="block italic text-[#d9a21b]">with kids</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">
            Lion dances, red envelopes and a river of lanterns. Here is where Bangkok families celebrate the Year of the Goat, with the
            places rated by crowd level, what the traditions mean, and how to make your own red envelopes and lanterns at home.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-white/30 bg-white/10 px-4 py-2 font-heading text-lg font-bold text-[#d9a21b]">
              {countdown}
            </span>
            <a href="#where" className="rounded-full bg-white px-5 py-2.5 font-semibold text-[#8f1621] transition hover:bg-white/90">
              Where to go
            </a>
            <a href="#make" className="rounded-full border-2 border-white/70 px-5 py-2 font-semibold text-white transition hover:bg-white/10">
              Make a lantern
            </a>
          </div>
          <p className="mt-6 text-sm text-white/70">by BKK Families · Updated {fmt(CHECKED)}</p>
        </div>
      </header>

      {/* JUMP TILES */}
      <nav aria-label="On this page" className="border-b border-black/5 bg-[#fdf1ee] px-4 py-5">
        <ul className="mx-auto grid max-w-6xl grid-cols-4 gap-2 sm:grid-cols-7">
          {JUMP.map((j) => (
            <li key={j.href}>
              <a
                href={j.href}
                className="flex h-full flex-col items-center gap-1 rounded-xl bg-white px-1 py-3 text-center text-xs font-bold text-[#8f1621] shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:ring-[#d9a21b]"
              >
                <span aria-hidden="true" className="text-2xl">{j.icon}</span>
                {j.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mx-auto max-w-6xl px-4">
        {/* QUICK FACTS */}
        <section className="py-12" aria-labelledby="when">
          <SectionHead id="when" eyebrow="The quick version" title={`When is Chinese New Year ${CNY_YEAR} in Bangkok?`} />
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-black/5 bg-white p-5 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-widest text-neutral-500">New Year&rsquo;s Day</p>
              <p className="mt-1 font-heading text-xl font-bold text-[#8f1621]">Sat 6 February</p>
              <p className="mt-1 text-[15px] text-neutral-600">
                The start of the Year of the Goat. New Year&rsquo;s Eve is Friday 5 February. It is not a national public holiday.
              </p>
            </div>
            <div className="rounded-xl border border-black/5 bg-white p-5 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-widest text-neutral-500">The three days</p>
              <p className="mt-1 font-heading text-xl font-bold text-[#8f1621]">4, 5 and 6 February</p>
              <p className="mt-1 text-[15px] text-neutral-600">
                Thai-Chinese families shop, worship and visit relatives on three days in a row. See <a href="#traditions" className="font-semibold text-[#a8720a] hover:underline">traditions</a>.
              </p>
            </div>
            <div className="rounded-xl border border-black/5 bg-white p-5 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-widest text-neutral-500">What is confirmed</p>
              <p className="mt-1 font-heading text-xl font-bold text-[#8f1621]">
                {confirmedCount} of {PLACES.length} so far
              </p>
              <p className="mt-1 text-[15px] text-neutral-600">
                Venues announce late, usually in January. Unconfirmed cards show what ran in {LAST_YEAR}, labelled so, and turn green as they confirm.
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* WHERE TO GO */}
      <section id="where" className="scroll-mt-20 bg-[#fdf1ee] px-4 py-14" aria-labelledby="where-h">
        <div className="mx-auto max-w-6xl">
          <SectionHead
            id="where-h"
            eyebrow="Where to celebrate"
            title="Where to celebrate Chinese New Year in Bangkok with kids"
            intro={`${PLACES.length} places for lion dances, lights and street food. Filter by area, type and what you need. Only the Four Seasons has announced ${CNY_YEAR} so far. Everything else is what ran in ${LAST_YEAR}, to help you plan until it is confirmed. Crowd levels are our estimate, because no venue publishes numbers.`}
          />
          <div className="mb-6 flex flex-wrap gap-5 text-sm text-neutral-600">
            <span className="flex items-center gap-2"><Meter meter={CROWD_METER} level={1} theme="cny" caption={false} /> Calm: fine with toddlers</span>
            <span className="flex items-center gap-2"><Meter meter={CROWD_METER} level={2} theme="cny" caption={false} /> Busy: go early</span>
            <span className="flex items-center gap-2"><Meter meter={CROWD_METER} level={3} theme="cny" caption={false} /> Packed: older kids only</span>
          </div>
          <FestiveFinder
            items={PLACES}
            groups={PLACE_GROUPS}
            toggles={PLACE_TOGGLES}
            meter={CROWD_METER}
            theme="cny"
            label="Filter places to celebrate Chinese New Year"
            noun="places"
            empty="Nothing matches that. Try another area or drop a filter."
            lastYear={LAST_YEAR}
          />
          <p className="mt-6 rounded-lg bg-white px-4 py-3 text-sm text-neutral-600 ring-1 ring-black/5">
            Know a family friendly Chinese New Year event we have missed, or running one yourself?{" "}
            <a href="mailto:info@bkkfamilies.com" className="font-semibold text-[#a8720a] hover:underline">Tell us</a> and we will add it.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4">
        {/* YAOWARAT */}
        <section id="yaowarat" className="scroll-mt-20 grid gap-8 py-14 md:grid-cols-2" aria-labelledby="yaowarat-h">
          <div>
            <SectionHead
              id="yaowarat-h"
              eyebrow="Bangkok's Chinatown"
              title="Yaowarat with kids: what to know"
              intro="Yaowarat Road is where most of Bangkok goes to feel Chinese New Year, and it is the most crowded place on this list. Here is how to do it with children."
            />
            <ul className="list-disc space-y-2 pl-5 text-[15px] text-neutral-700">
              <li><b>Get there by MRT.</b> Wat Mangkon is the nearest station, about a ten minute walk from the lights. Do not drive.</li>
              <li><b>Go when the lights come on.</b> Around 6pm is calmer and cooler than the 7pm to 10pm rush, and kids see the lanterns at their best.</li>
              <li><b>Pick a weekday.</b> Weekends are far busier.</li>
              <li><b>Budget for street food.</b> Snacks start at about 100 baht, so a family can graze for a few hundred.</li>
              <li><b>Carry, do not push.</b> Pavements are narrow and the crowd is thick.</li>
            </ul>
          </div>
          <div className="rounded-2xl p-6 text-white" style={{ background: RED }}>
            <p className="text-xs font-bold uppercase tracking-widest text-[#d9a21b]">What happened in 2026</p>
            <p className="mt-2 font-heading text-xl font-bold">A quieter Chinese New Year</p>
            <p className="mt-3 text-[15px] leading-relaxed text-white/90">
              The official Yaowarat celebration planned for 17 and 18 February 2026 was cancelled out of respect during the mourning period
              for Queen Sirikit, the Queen Mother. The street stayed open: the light installations between Odeon Circle and the Chaloem Buri
              intersection ran from 6pm to 11pm until 1 March, and food stalls and gold shops carried on.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-white/90">
              We do not yet know what 2027 will bring. We will update this page as soon as the district office or the Tourism Authority of
              Thailand announces its plans.
            </p>
          </div>
        </section>
      </div>

      {/* TRADITIONS */}
      <section id="traditions" className="scroll-mt-20 relative overflow-hidden px-4 py-16 text-white" style={{ background: RED }} aria-labelledby="traditions-h">
        <div className="relative mx-auto max-w-6xl">
          <SectionHead
            dark
            id="traditions-h"
            eyebrow="What it all means"
            title="Chinese New Year traditions, explained for kids"
            intro="A short guide to the words, colours and customs your children will see in Bangkok, so you can answer the questions on the way home."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TRADITIONS.map((g) => (
              <div key={g.title} className="rounded-xl bg-white/[0.08] p-5 ring-1 ring-white/10">
                <p className="text-sm font-semibold text-[#d9a21b]">{g.thai}</p>
                <h3 className="mt-1 font-heading text-xl font-bold">{g.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/85">{g.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4">
        {/* BY AGE */}
        <section id="by-age" className="scroll-mt-20 py-14" aria-labelledby="by-age-h">
          <SectionHead id="by-age-h" eyebrow="Plan by age" title="Chinese New Year in Bangkok, by age" intro="Picks from the list above, matched to what each age group copes with. If a pick is last year's programme, check it has been confirmed before you set off." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BY_AGE.map((a) => (
              <div key={a.who} className="rounded-xl border border-black/5 bg-white p-5 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-widest text-neutral-500">{a.who}</p>
                <h3 className="mt-1 font-heading text-lg font-bold text-[#8f1621]">{a.title}</h3>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] text-neutral-700">
                  {a.picks.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* MAKE */}
        <section id="make" className="scroll-mt-20 py-6 pb-14" aria-labelledby="make-h">
          <SectionHead id="make-h" eyebrow="At home" title="Make Chinese New Year crafts with kids" intro="All you need is red paper, a pair of scissors, tape and a gold pen. Do these on the weekend before, so the house is ready for the day." />
          <ol className="grid gap-4 sm:grid-cols-2">
            {MAKE_STEPS.map((s, i) => (
              <li key={s.title} className="flex gap-4 rounded-xl border border-black/5 bg-white p-5 shadow-sm">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-heading text-lg font-bold text-white" style={{ background: RED }}>
                  {i + 1}
                </span>
                <span>
                  <span className="block font-heading text-lg font-bold text-[#8f1621]">{s.title}</span>
                  <span className="mt-1 block text-[15px] leading-relaxed text-neutral-700">{s.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </section>

        {/* TIPS */}
        <section id="tips" className="scroll-mt-20 pb-14" aria-labelledby="tips-h">
          <SectionHead id="tips-h" eyebrow="Before you go" title="Tips for Chinese New Year in Bangkok with kids" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SAFETY_TIPS.map((t) => (
              <div key={t.title} className="rounded-xl border border-black/5 bg-white p-5 shadow-sm">
                <h3 className="font-heading text-lg font-bold text-[#8f1621]">{t.title}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-neutral-700">
                  {t.text}
                  {t.title === "Watch the incense" && (
                    <>
                      {" "}
                      <Link href="/blog/bangkok-smog-season-kids" className="font-semibold text-[#a8720a] hover:underline">Read the smog guide</Link>.
                    </>
                  )}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-20 pb-14" aria-labelledby="faq-h">
          <SectionHead id="faq-h" eyebrow="Quick answers" title="Chinese New Year in Bangkok FAQ" />
          <div className="max-w-3xl space-y-3">
            {FAQ.map((f) => (
              <details key={f.question} className="group rounded-xl border border-black/5 bg-white p-5 shadow-sm">
                <summary className="cursor-pointer font-heading text-lg font-bold text-[#8f1621]">{f.question}</summary>
                <p className="mt-2 text-[15px] leading-relaxed text-neutral-600">{f.answer}</p>
              </details>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="pb-16">
          <div className="flex flex-col items-start justify-between gap-5 rounded-2xl px-6 py-8 text-[#5a0c14] md:flex-row md:items-center md:px-10" style={{ background: GOLD }}>
            <div>
              <p className="font-heading text-2xl font-bold">Running a family Chinese New Year event?</p>
              <p className="mt-1 text-[#5a0c14]/80">Send us the details and we&rsquo;ll add it. We update this guide as venues announce their {CNY_YEAR} plans.</p>
            </div>
            <a href="mailto:info@bkkfamilies.com" className="shrink-0 rounded-full px-6 py-3 font-semibold text-white transition hover:opacity-90" style={{ background: RED }}>
              info@bkkfamilies.com
            </a>
          </div>
          <p className="mt-6 text-[15px] text-neutral-700">
            Celebrating with the kids this year? Share your photos in the{" "}
            <a href="https://www.facebook.com/groups/395501457186828" target="_blank" rel="noreferrer" className="font-semibold text-[#a8720a] hover:underline">
              Bangkok Expat Families
            </a>{" "}
            group. Looking for school holidays and camps? See our <Link href="/school-breaks" className="font-semibold text-[#a8720a] hover:underline">school breaks calendar</Link> and{" "}
            <Link href="/camps" className="font-semibold text-[#a8720a] hover:underline">camps directory</Link>.
          </p>
          <p className="mt-10 text-sm font-extrabold uppercase tracking-widest text-purple-dark">Your Bangkok Roadmap</p>
          <div className="mt-8 border-t border-black/10 pt-6">
            <Link href="/blog" className="text-sm font-semibold text-orange">← Back to Blog</Link>
          </div>
        </section>
      </div>
    </>
  );
}
