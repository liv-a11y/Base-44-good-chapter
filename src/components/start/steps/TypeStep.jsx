import { Check } from "lucide-react";
import StartQuestion from "@/components/start/StartQuestion";
import { CHAPTER_TYPES } from "@/lib/chapter-types";

/**
 * One line and one supporting colour per chapter. The line says what the
 * chapter is about, never what the person is. Colours are the brand's small
 * dose set: a band on the card, and the shadow once it is picked.
 */
const DETAILS = {
  "First home, alone": { line: "Their own keys and their own rules.", tone: "#C1812B" },
  Divorce: { line: "A new place, and one of everything.", tone: "#85522C" },
  "Coming out": { line: "More themselves than they were last year.", tone: "#FF7A6B" },
  "After a health scare": { line: "Ordinary days, back again.", tone: "#A3B298" },
  "Moving in together": { line: "Two households and one set of drawers.", tone: "#E59A6C" },
  "New city": { line: "Boxes everywhere, and nobody knows them yet.", tone: "#0B5B52" },
  "New job": { line: "A new week to get dressed for.", tone: "#635728" },
  "A big lifestyle change": { line: "Something stopped and something else started.", tone: "#C2402F" },
  Adoption: { line: "The household just got bigger.", tone: "#C1812B" },
  Retirement: { line: "Tuesdays belong to them now.", tone: "#A3B298" },
  "Something else": { line: "None of these. The next three questions will tell us." },
};

export default function TypeStep({ form, update, onNext, onBack }) {
  return (
    <StartQuestion
      label="The chapter"
      question="Which chapter is this?"
      hint="Pick the closest one. It only shapes the list. It does not label the person."
      canContinue={Boolean(form.chapterType)}
      onSubmit={onNext}
      onBack={onBack}
    >
      <div className="grid gap-3 sm:grid-cols-2">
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
                <span className="flex items-center justify-between gap-3">
                  <span className="gc-spec opacity-55">{String(index + 1).padStart(2, "0")}</span>
                  <Check
                    size={15}
                    strokeWidth={2}
                    aria-hidden="true"
                    className={active ? "shrink-0 opacity-100" : "shrink-0 opacity-0"}
                  />
                </span>
                <span className="mt-2 block font-heading text-[22px] leading-[1.12]">{type}</span>
                {detail.line ? (
                  <span className="mt-1.5 block text-[16px] leading-[1.35] opacity-75">
                    {detail.line}
                  </span>
                ) : null}
              </span>
            </button>
          );
        })}
      </div>
    </StartQuestion>
  );
}
