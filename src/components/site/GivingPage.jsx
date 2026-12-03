import { Link } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import GIVING_LOGOS from "@/lib/giving-logos";

const PAIRINGS = [
  {
    chapter: "Coming out",
    logo: GIVING_LOGOS.trevor,
    alt: "The Trevor Project logo",
    note: "Crisis support for LGBTQ young people.",
  },
  {
    chapter: "Divorce and starting over",
    logo: GIVING_LOGOS.hotline,
    alt: "National Domestic Violence Hotline logo",
    note: "Safety and support for people leaving.",
  },
  {
    chapter: "First place",
    logo: GIVING_LOGOS.habitat,
    alt: "Habitat for Humanity logo",
    note: "Homes for people who need one.",
  },
  {
    chapter: "A big, lonely change",
    logo: GIVING_LOGOS.shatterproof,
    alt: "Shatterproof logo",
    note: "Treatment and recovery support.",
  },
  {
    chapter: "Adoption and foster",
    logo: GIVING_LOGOS.daveThomas,
    alt: "Dave Thomas Foundation for Adoption logo",
    note: "Homes for children in foster care.",
  },
  {
    chapter: "Grief and healing",
    logo: GIVING_LOGOS.dougy,
    alt: "Dougy Center logo",
    note: "Support for grieving children and families.",
  },
];

const RULES = [
  {
    number: "01",
    title: "From our margin.",
    body: "Guests buy the gift. We give from what we earn. No tip jars, no round up at checkout.",
  },
  {
    number: "02",
    title: "Quiet by default.",
    body: "Nobody is told which cause a chapter supports unless the person approves it.",
  },
  {
    number: "03",
    title: "Once a year, on paper.",
    body: "We publish what went where. Dollars, classrooms, causes. Partners get their own line.",
  },
];

/** Three flat blocks: paper, clay, cobalt. No borders, no radius. */
const TONES = [
  { box: "bg-paper", label: "text-ink/55", title: "text-ink", body: "text-ink/85" },
  { box: "bg-clay", label: "text-plaster/70", title: "text-plaster", body: "text-plaster/90" },
  { box: "bg-cobalt", label: "text-plaster/70", title: "text-plaster", body: "text-plaster/90" },
];

export default function GivingPage() {
  return (
    <>
      <section className="border-b border-ink">
        <div className="mx-auto max-w-6xl px-6 py-14 md:py-20">
          <p className="gc-tag">Giving back</p>
          <h1 className="mt-6 max-w-[20ch] text-[34px] leading-[1.05] sm:text-[56px]">
            a share of every chapter goes to a nonprofit that knows it.
          </h1>
          <p className="mt-6 max-w-[46rem] text-[19px] leading-[1.45] text-ink/85">
            Partners can direct giving to a local nonprofit in their community, or one their team
            cares about.
          </p>
        </div>
      </section>

      {/* The one story the page is built around. */}
      <section aria-labelledby="default-cause" className="bg-paper">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-14 md:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] md:gap-16 md:py-20">
          <div className="flex items-center justify-center bg-paper p-10 md:min-h-[280px]">
            <Image
              src={GIVING_LOGOS.donorsChoose}
              alt="DonorsChoose logo"
              fittingType="fit"
              className="h-auto max-h-[88px] w-auto max-w-[80%]"
            />
          </div>
          <div>
            <p className="gc-tag">When no cause is picked</p>
            <h2
              id="default-cause"
              className="mt-5 max-w-[24ch] text-[28px] leading-[1.06] sm:text-[40px]"
            >
              every other chapter helps a teacher start a child’s next one.
            </h2>
            <p className="mt-6 max-w-[52ch] text-[19px] leading-[1.45] text-ink/85">
              When no cause is chosen, our margin goes to DonorsChoose. Public school teachers asking
              for what their students need. Books. Pencils. A rug for story time. Helping a kid start
              their next chapter right.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="pairings-heading" className="mx-auto max-w-6xl px-6 py-14 md:py-20">
        <div className="flex flex-wrap items-end justify-between gap-5 border-b border-ink pb-5">
          <h2 id="pairings-heading" className="text-[26px] leading-[1.1] sm:text-[34px]">
            six chapters, six places.
          </h2>
          <p className="max-w-[34ch] text-[17px] leading-[1.4] text-ink/70">
            Where a chapter can point, when the person would rather it went somewhere close to home.
          </p>
        </div>

        <ul>
          {PAIRINGS.map((pairing) => (
            <li
              key={pairing.chapter}
              className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-5 border-b border-ink/20 py-5 sm:grid-cols-[minmax(0,20rem)_minmax(0,1fr)_auto] sm:gap-8"
            >
              <p className="text-[21px] leading-[1.15]">{pairing.chapter}</p>
              <p className="col-span-2 order-3 text-[17px] leading-[1.4] text-ink/80 sm:order-none sm:col-span-1">
                {pairing.note}
              </p>
              <span className="flex h-11 w-20 shrink-0 items-center justify-center bg-paper px-2">
                <Image
                  src={pairing.logo}
                  alt={pairing.alt}
                  fittingType="fit"
                  className="h-auto max-h-[28px] w-auto max-w-full"
                />
              </span>
            </li>
          ))}
        </ul>

        <p className="mt-7 max-w-[70ch] text-[14px] leading-[1.55] text-ink/55">
          Illustrative pairings only. No agreements signed or endorsements implied. Logos belong to
          their respective organizations. Percentage to be set, from our margin, not the gift.
          Structure set with counsel.
        </p>
      </section>

      <section aria-labelledby="rules-heading" className="border-y border-ink">
        <div className="mx-auto max-w-6xl px-6 py-14 md:py-20">
          <h2 id="rules-heading" className="max-w-[24ch] text-[26px] leading-[1.1] sm:text-[34px]">
            how it works, in three rules.
          </h2>
          <div className="mt-10 grid gap-4 md:grid-cols-3 md:gap-5">
            {RULES.map((rule, index) => {
              const tone = TONES[index % TONES.length];
              return (
                <div key={rule.number} className={`flex flex-col p-7 ${tone.box}`}>
                  <span className={`gc-label ${tone.label}`}>{rule.number}</span>
                  <p className={`mt-8 text-[28px] leading-[1.05] ${tone.title}`}>{rule.title}</p>
                  <p className={`mt-4 text-[17px] leading-[1.45] ${tone.body}`}>{rule.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14 md:py-20">
        <p className="max-w-[26ch] text-[26px] leading-[1.1] sm:text-[34px]">
          every chapter gives back to the cause that knows it.
        </p>
        <Link to="/" hash="invite" className="gc-btn mt-7">
          <span className="gc-btn-label">Request an invitation</span>
        </Link>
      </section>
    </>
  );
}