import StartQuestion from "@/components/start/StartQuestion";

/**
 * Three ways in. Same cards as the chapter step: a colour band, a number, a
 * title, one line, and a verdict once it is picked. The jokes are on bad
 * gifts, never on the starter.
 */
const PATHS = [
  {
    value: "anchor_gift",
    title: "I know the first gift.",
    line: "You name the one thing you would hand them yourself. Seven more get built around it.",
    verdict: "good. you already know them better than any store does.",
    tone: "#C1812B",
  },
  {
    value: "employer_pool",
    title: "Work is paying.",
    line: "Their employer set one amount per person. The chapter gets built inside it.",
    verdict: "an employer doing something useful. write the date down.",
    tone: "#0B5B52",
  },
  {
    value: "realtor_budget",
    title: "I'm their realtor.",
    line: "You set one amount per client. The anchor gift and the seven after it fit inside it.",
    verdict: "better than a cutting board with your logo on it. they will remember this one.",
    tone: "#C2402F",
  },
];

export default function PathStep({ form, update, onNext }) {
  const picked = PATHS.find((path) => path.value === form.path);

  return (
    <StartQuestion
      label="How it starts"
      question="Someone you know did a big thing. How do you want to back them?"
      hint="Whichever you pick, a curator builds the list by hand and they approve every piece of it. Nobody gets ambushed with a fondue set."
      canContinue={Boolean(form.path)}
      onSubmit={onNext}
    >
      <div className="grid gap-3.5">
        {PATHS.map((path, index) => {
          const active = form.path === path.value;
          return (
            <button
              key={path.value}
              type="button"
              className="gc-chapter"
              style={{ "--tone": path.tone }}
              aria-pressed={active}
              onClick={() => update({ path: path.value })}
            >
              <span className="gc-chapter-band" aria-hidden="true" />
              <span className="block min-w-0 flex-1 px-4 py-3.5">
                <span className="flex min-h-[30px] items-center justify-between gap-3">
                  <span className="gc-spec opacity-55">{String(index + 1).padStart(2, "0")}</span>
                  {active ? (
                    <span className="gc-tag gc-chapter-stamp" aria-hidden="true">
                      this way.
                    </span>
                  ) : null}
                </span>
                <span className="mt-1.5 block font-heading text-[24px] leading-[1.12]">
                  {path.title}
                </span>
                <span className="mt-1.5 block text-[17px] leading-[1.35] opacity-75">
                  {path.line}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-9 min-h-[96px]" aria-live="polite">
        {picked ? (
          <div key={picked.value} className="gc-step border-l-2 border-clay pl-4">
            <span className="gc-label text-clay">For the record</span>
            <p className="gc-loud mt-2 text-[clamp(24px,3vw,32px)] leading-[1.08] text-ink">
              {picked.verdict}
            </p>
          </div>
        ) : null}
      </div>
    </StartQuestion>
  );
}
