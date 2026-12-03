import { createFileRoute, Link } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import { sampleProducts } from "@/lib/sample-products";

export const Route = createFileRoute("/_site/partners/")({
  head: () => ({
    meta: [
      { title: "Partners .  Good Chapter" },
      {
        name: "description",
        content:
          "Employers, agents and brands start a Good Chapter on someone's behalf. The person approves it privately. Nobody has to ask.",
      },
      { property: "og:title", content: "Partners .  Good Chapter" },
      {
        property: "og:description",
        content:
          "Employers, agents and brands start a Good Chapter on someone's behalf. The person approves it privately. Nobody has to ask.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PartnersPage,
});

const steps = [
  {
    n: "01",
    title: "You start it",
    copy: "From your portal, your closing checklist or your storefront. One link, no setup on their side.",
  },
  {
    n: "02",
    title: "They approve it",
    copy: "The person keeps, cuts or adds items in private. You never see their edits.",
  },
  {
    n: "03",
    title: "Their people show up",
    copy: "Friends, family and coworkers give from a curated list. Your name is on the invite, if you want it there.",
  },
];

const pathways = [
  {
    to: "/partners/employers",
    label: "Employers & benefits brokers",
    headline: "The milestone benefit for everything after the wedding.",
    bullets: [
      "Puts your existing engagement budget to work",
      "A teammate starts it, HR never sees the list",
      "No integration needed to start",
    ],
    footer: "For employers",
    photo: sampleProducts[4].photo,
    alt: "Citron kettle",
  },
  {
    to: "/partners/real-estate",
    label: "Real estate agents & lenders",
    headline: "A closing gift that keeps showing up.",
    bullets: [
      "Start a First Place chapter at closing",
      "Friends and family furnish the new home",
      "Your name on every gift that arrives",
    ],
    footer: "For agents",
    photo: sampleProducts[6].photo,
    alt: "Cobalt toolbox",
  },
  {
    to: "/partners/brands",
    label: "Brands & collaborations",
    headline: "Be the thing someone actually wanted.",
    bullets: [
      "A named slot in chapters that fit you",
      "Co-branded editions for a single life moment",
    ],
    footer: "For brands",
    photo: sampleProducts[3].photo,
    alt: "Cast iron skillet",
  },
];

const rules = [
  { n: "01", title: "Consent first", copy: "Nothing goes out until the person approves it, twice." },
  { n: "02", title: "You never see edits", copy: "What they keep or cut stays between them and the list." },
  { n: "03", title: "No cash asks", copy: "Gifts only. The moment it's money, it's an ask." },
  { n: "04", title: "No data sold", copy: "Guest names and emails are never shared or resold." },
];

function PartnersPage() {
  return (
    <>
      <section className="border-b border-ink">
        <div className="mx-auto grid max-w-6xl items-end gap-10 px-6 py-14 md:grid-cols-[minmax(0,1.15fr)_minmax(0,.85fr)] md:gap-16 md:py-20">
          <div>
            <p className="gc-label text-ink/65">Partners</p>
            <h1 className="mt-6 max-w-[15ch] text-[36px] leading-[1.04] sm:text-[62px]">
              You’re already in the room when life changes.
            </h1>
            <p className="mt-6 max-w-[36rem] text-[19px] leading-[1.45] text-ink/85">
              Good Chapter lets the people around a milestone start a chapter on someone’s behalf: an
              employer, an agent at closing, a brand they love. The person approves it privately.
              Nobody has to ask.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <a
                href="mailto:liv@goodchaptercollective.com?subject=Good%20Chapter%20partnership"
                className="gc-btn"
              >
                <span className="gc-btn-label">Book a call</span>
              </a>
              <a
                href="#partners"
                className="text-[18px] underline underline-offset-[6px] hover:text-cobalt"
              >
                Find your page
              </a>
            </div>
          </div>
          <div className="border border-ink bg-paper p-3">
            <Image
              src={sampleProducts[0].photo}
              alt={sampleProducts[0].name ?? "A sample gift"}
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Ink band: three steps, no cards. */}
      <section className="bg-ink text-plaster">
        <div className="mx-auto max-w-6xl px-6 py-14 md:py-20">
          <p className="gc-label text-plaster/60">How it works</p>
          <div className="mt-10 grid gap-9 border-t border-plaster/40 pt-7 md:grid-cols-3 md:gap-12">
            {steps.map((step) => (
              <div key={step.n}>
                <span className="gc-spec text-plaster/60">{step.n}</span>
                <h3 className="mt-3 text-[26px] leading-[1.1]">{step.title}</h3>
                <p className="mt-3 text-[17px] leading-[1.5] text-plaster/85">{step.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="partners" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-14 md:py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-[18ch] text-[30px] leading-[1.05] sm:text-[46px]">
            Three ways to partner.
          </h2>
          <p className="max-w-[26rem] text-[18px] leading-[1.45] text-ink/75">
            Same mechanic, different moment. Pick the one that sounds like you.
          </p>
        </div>

        <div className="mt-10">
          {pathways.map((pathway) => (
            <Link
              key={pathway.to}
              to={pathway.to}
              className="group grid gap-7 border-t border-ink py-9 transition-colors hover:bg-paper md:grid-cols-[minmax(0,.78fr)_minmax(0,1.22fr)] md:items-center md:gap-14 md:py-10"
            >
              <Image
                src={pathway.photo}
                alt={pathway.alt}
                className="aspect-[4/3] w-full border border-ink/15 object-cover"
              />
              <div>
                <span className="gc-label text-clay">{pathway.label}</span>
                <h3 className="mt-4 max-w-[22ch] text-[26px] leading-[1.08] sm:text-[32px]">
                  {pathway.headline}
                </h3>
                <ul className="mt-5 flex flex-col gap-2.5">
                  {pathway.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3 text-[17px] leading-[1.45] text-ink/85">
                      <span className="mt-[11px] h-px w-4 shrink-0 bg-clay" aria-hidden="true" />
                      {bullet}
                    </li>
                  ))}
                </ul>
                <span className="gc-label gc-link mt-6 inline-block pb-0.5 group-hover:text-cobalt group-hover:border-cobalt">
                  {pathway.footer}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-ink bg-paper">
        <div className="mx-auto max-w-6xl px-6 py-14 md:py-20">
          <h2 className="max-w-[22ch] text-[28px] leading-[1.05] sm:text-[40px]">
            What stays true for every partner.
          </h2>
          <div className="mt-10 grid gap-8 border-t border-ink pt-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
            {rules.map((rule) => (
              <div key={rule.n}>
                <span className="gc-spec text-ink/55">{rule.n}</span>
                <h3 className="mt-3 text-[23px] leading-[1.1]">{rule.title}</h3>
                <p className="mt-3 text-[17px] leading-[1.45] text-ink/85">{rule.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink text-plaster">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-9 px-6 py-14 md:py-16">
          <h2 className="max-w-[20ch] text-[28px] leading-[1.06] sm:text-[40px]">
            Founding partners, starting now. Fully concierge-managed.
          </h2>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href="mailto:liv@goodchaptercollective.com?subject=Good%20Chapter%20pilot"
              className="gc-btn gc-btn--reverse"
            >
              <span className="gc-btn-label">Book a call</span>
            </a>
            <a
              href="mailto:liv@goodchaptercollective.com"
              className="text-[16px] text-plaster/85 underline underline-offset-4 hover:text-plaster"
            >
              liv@goodchaptercollective.com
            </a>
          </div>
        </div>
      </section>
    </>
  );
}