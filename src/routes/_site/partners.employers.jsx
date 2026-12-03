import { createFileRoute, Link } from "@tanstack/react-router";
import InviteSection from "@/components/site/InviteSection";

const kitchen = "/media/scene-kitchen-moving-day.webp";

const title = "For employers. Good Chapter, Co.";
const description =
  "A private way for teams to show up for the life chapters that never make the HR calendar.";

export const Route = createFileRoute("/_site/partners/employers")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EmployersPage,
});

const steps = [
  {
    n: "01",
    h: "A teammate starts a draft.",
    p: "A coworker picks a few curated gifts that fit. A draft, not an announcement.",
  },
  {
    n: "02",
    h: "The employee approves it.",
    p: "Two clicks. Keep what fits, swap what does not. Nothing moves until they say yes.",
  },
  {
    n: "03",
    h: "The company covers the anchor.",
    p: "Your pool funds the first gift. Teammates may add one, never required.",
  },
  { n: "04", h: "It arrives.", p: "To an address the employee enters. Never in employer reporting." },
];

const measures = [
  { h: "Support gap", p: "“My team notices what matters to me,” in your own survey." },
  { h: "Support multiplier", p: "How often teammates add after the company gift." },
  { h: "Reach", p: "People who added after the gift was claimed." },
  { h: "Recipient pulse", p: "One question after delivery: did it feel thoughtful?" },
];

const privacy = [
  "Counts and spend only. Never a name, a reason, or a message.",
  "Groups under five roll up, so no one can be identified.",
  "The address is used only for delivery. Never in employer reporting.",
  "Taking part is optional. Not taking part is silent.",
  "Not an EAP or a clinical service. It sits beside leave and never replaces it.",
];

const faq = [
  { q: "Does my company see why?", a: "No. Counts and spend only." },
  { q: "Is this cash or a stipend?", a: "No. A useful object the employee chooses to keep." },
  {
    q: "Who authorizes the money?",
    a: "HR sets a pool in advance. Nothing is drawn from the pool until the employee approves.",
  },
  { q: "How does the survey connect?", a: "Add four questions to your next survey. We read the results together." },
  { q: "What about tax?", a: "We are confirming treatment with counsel. No guidance until then." },
];

function EmployersPage() {
  return (
    <>
      <section className="border-b border-ink">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-14 md:grid-cols-[minmax(0,1.05fr)_minmax(0,.95fr)] md:gap-14 md:py-20">
          <div>
            <p className="gc-label text-ink/65">For people and HR leaders</p>
            <h1 className="mt-6 max-w-[18ch] text-[34px] leading-[1.04] sm:text-[52px]">
              Company swag isn’t care. And life happens outside of maternity leave.
            </h1>
            <p className="mt-6 max-w-[34rem] text-[19px] leading-[1.45] text-ink/85">
              Your engagement budget, turned into useful gifts for the moments that never make the HR
              calendar.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <a href="#start" className="gc-btn">
                <span className="gc-btn-label">Start with your team</span>
              </a>
              <Link
                to="/partners/employers/library"
                className="text-[18px] underline underline-offset-[6px] hover:text-cobalt"
              >
                Free library for managers
              </Link>
            </div>
            <p className="gc-label mt-7 text-ink/55">
              Counts and spend only. Nobody sees why. No integration to start.
            </p>
          </div>
          <img
            src={kitchen}
            alt="A kitchen on moving day with a citron kettle, dishes in a moving box, and keys on the counter."
            width={1200}
            height={800}
            className="aspect-[3/2] w-full border border-ink object-cover"
          />
        </div>
      </section>

      <section aria-labelledby="gap-heading" className="bg-paper">
        <div className="mx-auto max-w-3xl px-6 py-14 md:py-20">
          <p className="gc-label text-ink/65">The gap</p>
          <h2
            id="gap-heading"
            className="mt-5 max-w-[24ch] text-[28px] leading-[1.06] sm:text-[40px]"
          >
            Leave covers the loss. Who covers the first apartment?
          </h2>
          <p className="mt-6 text-[19px] leading-[1.5] text-ink/85">
            Employers do right by the hard moments. Almost nothing exists for the good ones. A first
            place. A new role. A parent moving in. HR rarely hears about them.
          </p>
          <p className="mt-9 border-l border-ink pl-6 text-[24px] leading-[1.2] sm:text-[30px]">
            Sometimes a teammate knows. Sometimes a manager knows. Good Chapter turns “we should do
            something” into something real.
          </p>
        </div>
      </section>

      <section aria-labelledby="steps-heading" className="mx-auto max-w-6xl px-6 py-14 md:py-20">
        <p className="gc-label text-ink/65">How it works</p>
        <h2 id="steps-heading" className="mt-5 max-w-[20ch] text-[28px] leading-[1.06] sm:text-[40px]">
          Four steps. Nobody asks.
        </h2>
        <div className="mt-10 grid gap-8 border-t border-ink pt-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {steps.map((s) => (
            <div key={s.n}>
              <span className="gc-spec text-ink/55">{s.n}</span>
              <h3 className="mt-3 text-[23px] leading-[1.1]">{s.h}</h3>
              <p className="mt-3 text-[17px] leading-[1.45] text-ink/85">{s.p}</p>
            </div>
          ))}
        </div>
        <p className="mt-9 max-w-[62ch] text-[16px] leading-[1.5] text-ink/65">
          Sample gifts come from independent makers, trusted retailers, and friends of Good Chapter.
          No platform fees. Never marked up above retail.{" "}
          <Link to="/giving" className="gc-link">
            A share of our margin goes to a cause your company selects.
          </Link>
        </p>
      </section>

      <section className="border-y border-ink">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-14 md:grid-cols-2 md:gap-16 md:py-20">
          <div>
            <p className="gc-label text-ink/65">What you measure</p>
            <h2 className="mt-5 text-[26px] leading-[1.08] sm:text-[34px]">Four numbers. No names.</h2>
            <dl className="mt-8 border-t border-ink">
              {measures.map((m) => (
                <div key={m.h} className="border-b border-ink/20 py-4">
                  <dt className="gc-label text-ink/60">{m.h}</dt>
                  <dd className="mt-2 text-[17px] leading-[1.45] text-ink/85">{m.p}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-[15px] leading-[1.5] text-ink/55">
              No team has run this yet. We will report these in your own numbers at day 90.
            </p>
          </div>

          <div>
            <p className="gc-label text-ink/65">Privacy</p>
            <h2 className="mt-5 text-[26px] leading-[1.08] sm:text-[34px]">
              Private by design, so HR can say yes.
            </h2>
            <ul className="mt-8 border-t border-ink">
              {privacy.map((p) => (
                <li
                  key={p}
                  className="border-b border-ink/20 py-4 text-[17px] leading-[1.45] text-ink/85"
                >
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="budget-heading" className="bg-paper">
        <div className="mx-auto grid max-w-6xl items-baseline gap-6 px-6 py-14 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:gap-16 md:py-20">
          <div>
            <p className="gc-label text-ink/65">The budget</p>
            <h2
              id="budget-heading"
              className="mt-5 max-w-[18ch] text-[28px] leading-[1.06] sm:text-[40px]"
            >
              A modest pool. A clearer signal.
            </h2>
          </div>
          <p className="max-w-[46ch] text-[19px] leading-[1.5] text-ink/85">
            A $10,000 pool with a $200 anchor gift covers about fifty chapters over 90 days. You set
            the numbers. The gift is the cost.
          </p>
        </div>
      </section>

      <section aria-labelledby="faq-heading" className="mx-auto max-w-3xl px-6 py-14 md:py-20">
        <p className="gc-label text-ink/65">HR questions</p>
        <h2 id="faq-heading" className="mt-5 text-[26px] leading-[1.08] sm:text-[34px]">
          What people ask us first.
        </h2>
        <dl className="mt-8 border-t border-ink">
          {faq.map((f) => (
            <div key={f.q} className="border-b border-ink/20 py-5">
              <dt className="text-[21px] leading-[1.2]">{f.q}</dt>
              <dd className="mt-2 text-[17px] leading-[1.45] text-ink/85">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <InviteSection id="start" defaultInterest="Founding partner: Employer" />
    </>
  );
}