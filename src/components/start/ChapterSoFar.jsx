import { CHAPTER_TONES, chapterLabel } from "@/lib/chapter-types";

const PATH_LABEL = {
  anchor_gift: "An anchor gift",
  employer_pool: "A pool from work",
  realtor_budget: "A realtor's budget",
};

const first = (name) => (name || "").trim().split(/\s+/)[0] || "";

/** A fact about the chapter: an inked stamp once it is known, a dashed outline until then. */
function Stamp({ label, value, tone }) {
  return value ? (
    <span key={value} className="gc-stamp gc-stamp--set" style={{ "--tone": tone }}>
      {value}
    </span>
  ) : (
    <span className="gc-stamp gc-stamp--empty">{label}</span>
  );
}

/**
 * The chapter so far, as a paper gift tag hanging beside the questions. It
 * starts nearly blank and gets written on: the name goes on large, the chapter
 * under it in its own colour, and the rest lands as stamps.
 */
export default function ChapterSoFar({ form }) {
  const guests = form.guests.filter((row) => row.name.trim() || row.email.trim()).length;
  const person = first(form.personName);
  const chapter = form.chapterType ? chapterLabel(form.chapterType, form.chapterName) : "";
  const tone = CHAPTER_TONES[form.chapterType] ?? "#C2402F";
  const starts = PATH_LABEL[form.path] ?? "";
  const done = [person, chapter, starts, guests].filter(Boolean).length;

  return (
    <div className="gc-sofar">
      <svg
        className="pointer-events-none absolute left-1/2 top-[-46px] ml-[-6px]"
        width="64"
        height="68"
        viewBox="0 0 64 68"
        fill="none"
        aria-hidden="true"
      >
        <path d="M6 66 C 2 34, 52 44, 44 2" stroke="#C2402F" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <span className="gc-sofar-hole" aria-hidden="true" />

      <div className="flex items-center justify-between gap-3 px-5 pt-11">
        <span className="gc-label text-ink/55">The chapter so far</span>
        <span className="gc-sticker" style={{ rotate: "4deg" }}>
          Draft
        </span>
      </div>

      <div className="px-5 pt-6">
        <p className="gc-label text-[11px] text-ink/45">For</p>
        <p
          key={person || "nobody"}
          className={`gc-loud mt-1 break-words text-[46px] ${person ? "gc-step text-ink" : "text-ink/20"}`}
        >
          {person ? `${person}.` : "someone."}
        </p>
      </div>

      <div className="px-5 pt-5">
        <p className="gc-label text-[11px] text-ink/45">In the chapter</p>
        <p
          key={chapter || "none"}
          className={`mt-1.5 break-words font-heading text-[25px] leading-[1.12] ${
            chapter ? "gc-step text-ink" : "text-ink/25"
          }`}
        >
          {chapter || "Not picked yet"}
        </p>
        <span
          className={`mt-2.5 block h-[7px] w-20 border border-ink ${chapter ? "" : "border-dashed opacity-30"}`}
          style={chapter ? { background: tone } : undefined}
          aria-hidden="true"
        />
      </div>

      <div className="flex flex-wrap gap-x-3 gap-y-3 px-5 pb-5 pt-6">
        <Stamp label="Starts with" value={starts} tone="#C1812B" />
        <Stamp
          label="Guests"
          value={guests ? `${guests} ${guests === 1 ? "guest" : "guests"} named` : ""}
          tone="#E59A6C"
        />
      </div>

      <div className="flex items-center gap-2 px-5 pb-5">
        {[0, 1, 2, 3].map((slot) => (
          <span
            key={slot}
            className={`h-2.5 w-2.5 rounded-full border border-ink ${slot < done ? "bg-ink" : ""}`}
            aria-hidden="true"
          />
        ))}
        <span className="gc-spec ml-1 text-[11px] text-ink/50">{done} of 4</span>
      </div>

      <p className="bg-ink px-5 py-3.5 text-[14px] leading-[1.42] text-plaster">
        Nothing is sent until the curator builds the list and {person || "the person"} says yes to
        it.
      </p>
    </div>
  );
}
