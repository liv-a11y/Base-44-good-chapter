import StartQuestion from "@/components/start/StartQuestion";
import { CHAPTER_TYPES, OWN_CHAPTER } from "@/lib/chapter-types";

/**
 * Each chapter carries a dry line, a supporting colour, and a verdict that
 * appears once it is picked, with the person's name in it. The jokes are on
 * the gift industry and the milestones it bothers to notice. Never on the
 * person.
 */
const DETAILS = {
  "First home, alone": {
    line: "One name on the deed.",
    verdict: (n) => `${n} bought a house without a wedding. Nobody sent a toaster. Rude.`,
    tone: "#C1812B",
  },
  Divorce: {
    line: "The wedding got a registry. This did not.",
    verdict: (n) => `The wedding got eight place settings. ${n} gets better ones this time.`,
    tone: "#85522C",
  },
  "Coming out": {
    line: "No aisle and no cake. Still a very big day.",
    verdict: (n) => `${n} said it out loud. That beats a bridal shower.`,
    tone: "#FF7A6B",
  },
  "After a health scare": {
    line: "No balloons. No fruit basket.",
    verdict: (n) => `${n} is still here. That deserves more than a card everyone signed.`,
    tone: "#A3B298",
  },
  "Moving in together": {
    line: "No ring required.",
    verdict: (n) => `${n} merged two kitchens without a ceremony. It still counts.`,
    tone: "#E59A6C",
  },
  "New city": {
    line: "Left on purpose. Knows nobody. Yet.",
    verdict: (n) => `${n} packed up a whole life. A group text is not enough.`,
    tone: "#0B5B52",
  },
  "New job": {
    line: "Out of the old place at last.",
    verdict: (n) => `${n} got out. The old job gets nothing. ${n} gets a list.`,
    tone: "#635728",
  },
  "A big lifestyle change": {
    line: "Quit one thing. Started another.",
    verdict: (n) => `${n} rewrote the whole plot. Somebody should clap.`,
    tone: "#C2402F",
  },
  Adoption: {
    line: "The family grew and no shower invite went out.",
    verdict: (n) => `${n}'s house just got louder. Good.`,
    tone: "#C1812B",
  },
  Retirement: {
    line: "Decades in. A sheet cake will not cover it.",
    verdict: (n) => `${n} is done. A break room sheet cake is an insult.`,
    tone: "#A3B298",
  },
  // The eleventh card is the starter's to name. No colour of its own, no
  // verdict from us: theirs are written below, around the name they give it.
  [OWN_CHAPTER]: {
    title: "Write your own.",
    line: "Nobody approved the first ten either. Name this one yourself.",
  },
};

const ownVerdict = (n, name) =>
  name
    ? `${n} is in a chapter called ${name}. It counts because you said so.`
    : `${n} is in a chapter nobody has named yet. Go on. Name it.`;

/** The milestones that already get a registry. Listed so we can cross them out. */
const COVERED = ["Wedding", "Baby shower", "Engagement"];

const first = (name) => (name || "").trim().split(/\s+/)[0] || "";

export default function TypeStep({ form, update, onNext, onBack }) {
  const person = first(form.personName);
  const picked = DETAILS[form.chapterType];
  const own = form.chapterType === OWN_CHAPTER;
  const ownName = (form.chapterName || "").trim();
  const verdict = own
    ? ownVerdict(person || "They", ownName)
    : picked?.verdict?.(person || "They");

  return (
    <StartQuestion
      label="The chapter"
      question={person ? `Which chapter is ${person} in?` : "Which chapter is this?"}
      hint={`Pick the closest one. It shapes the list. It does not label ${person || "the person"}.`}
      canContinue={Boolean(form.chapterType)}
      onSubmit={onNext}
      onBack={onBack}
    >
      <div className="mb-7 flex flex-wrap items-center gap-x-4 gap-y-2">
        <span className="gc-label text-ink/50">Not on this list</span>
        {COVERED.map((name) => (
          <span key={name} className="gc-struck text-[18px] leading-none text-ink/60">
            {name}
          </span>
        ))}
        <span className="gc-tag">they have had enough.</span>
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2">
        {CHAPTER_TYPES.map((type, index) => {
          const active = form.chapterType === type;
          const detail = DETAILS[type] ?? {};
          const open = !detail.tone;
          return (
            <button
              key={type}
              type="button"
              className={`gc-chapter ${open ? "gc-chapter--open sm:col-span-2" : ""}`}
              style={detail.tone ? { "--tone": detail.tone } : undefined}
              aria-pressed={active}
              onClick={() => update({ chapterType: type })}
            >
              {open ? null : <span className="gc-chapter-band" aria-hidden="true" />}
              <span className="block min-w-0 flex-1 px-4 py-3.5">
                <span className="flex min-h-[30px] items-center justify-between gap-3">
                  <span className="gc-spec opacity-55">{String(index + 1).padStart(2, "0")}</span>
                  {active ? (
                    <span className="gc-tag gc-chapter-stamp" aria-hidden="true">
                      this one.
                    </span>
                  ) : null}
                </span>
                <span className="mt-1.5 block break-words font-heading text-[22px] leading-[1.12]">
                  {open ? (active && ownName) || detail.title : type}
                </span>
                {detail.line ? (
                  <span className="mt-1.5 block text-[16px] leading-[1.35] opacity-75">
                    {open && active && ownName
                      ? "Named by you. That is how the other ten started too."
                      : detail.line}
                  </span>
                ) : null}
              </span>
            </button>
          );
        })}
      </div>

      {own ? (
        <div className="gc-step mt-7">
          <label htmlFor="chapter-name" className="gc-label text-ink/60">
            What do you call it?
          </label>
          <input
            id="chapter-name"
            className="gc-input mt-2"
            value={form.chapterName || ""}
            onChange={(event) => update({ chapterName: event.target.value })}
            placeholder="Sold the bakery"
            autoComplete="off"
            autoFocus
            maxLength={60}
          />
          <p className="mt-2 text-[15px] leading-[1.4] text-ink/55">
            Your words, as you wrote them. The curator builds from this.
          </p>
        </div>
      ) : null}

      <div className="mt-9 min-h-[104px]" aria-live="polite">
        {verdict ? (
          <div key={form.chapterType} className="gc-step border-l-2 border-clay pl-4">
            <span className="gc-label text-clay">For the record</span>
            <p className="gc-loud mt-2 break-words text-[clamp(24px,3vw,32px)] leading-[1.08] text-ink">
              {verdict}
            </p>
          </div>
        ) : null}
      </div>
    </StartQuestion>
  );
}
