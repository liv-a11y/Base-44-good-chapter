import { useState } from "react";
import { ArrowRight } from "lucide-react";
import InterviewChat from "@/components/interview/InterviewChat";
import { interviewSeed } from "@/lib/chapter-questions";

const first = (name) => (name || "").trim().split(/\s+/)[0] || "them";
const emailOk = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((value || "").trim());

export default function InterviewStep({ form, update, onNext, onBack }) {
  const person = first(form.personName);
  const [picked, setPicked] = useState(form.starterIdeas ? form.starterIdeas.split(":")[0] : "");

  const seedMessage = interviewSeed(form);

  // The interview only opens once we know who is asking and who it is for.
  const known =
    form.personName.trim() &&
    emailOk(form.personEmail) &&
    form.starterName.trim() &&
    emailOk(form.starterEmail);
  const record = `Ideas for one chapter. Not the list. Started by ${form.starterName.trim()} (${form.starterEmail.trim()}) for ${form.personName.trim()} (${form.personEmail.trim()}).`;

  const keep = (idea) => {
    setPicked(idea.name);
    update({
      starterIdeas: `${idea.name}: ${idea.why || idea.what || ""}`.trim(),
      anchorIdea: idea.name,
      anchorNote: [idea.what, idea.why].filter(Boolean).join(" "),
    });
  };

  return (
    <div className="gc-step">
      <span className="gc-label text-ink/55">The interview, with Tag</span>
      <h1 className="mt-4 text-[clamp(30px,4.4vw,48px)]">Now the things only you know about {person}.</h1>
      <p className="mt-4 max-w-[44ch] text-[21px] leading-[1.38] text-ink/85">
        Tag asks a few questions. No wrong answers, only boring ones. Tag is not a person. What
        comes back is an idea, not the chapter. A real curator builds the whole list, and {person}{" "}
        approves every one.
      </p>

      {known ? (
        <div className="mt-7 border border-ink bg-[#fdf8f2] p-4 shadow-[9px_9px_0_#651C1A] sm:p-5">
          <InterviewChat
            agentName="item_interviewer"
            seedMessage={seedMessage}
            record={record}
            onPick={keep}
            pickedName={picked}
          />
        </div>
      ) : (
        <p className="mt-6 max-w-[46ch] border-l border-clay pl-3 text-[15px] leading-[1.4] text-clay">
          Go back and add a name and an email for you and for {person}. The interview opens after
          that.
        </p>
      )}

      {picked ? (
        <p className="gc-label mt-4 text-clay">Kept: {picked}. The curator sees it with the chapter.</p>
      ) : (
        <p className="mt-3 max-w-[44ch] text-[15px] leading-[1.4] text-ink/55">
          Optional. Say as little as you like. Nothing from this conversation is shared with{" "}
          {person}.
        </p>
      )}

      <div className="mt-10 flex items-center justify-between gap-4 border-t border-ink pt-6">
        <button type="button" onClick={onBack} className="gc-label gc-link pb-0.5">
          Back
        </button>
        <button type="button" onClick={onNext} className="gc-btn">
          <span className="gc-btn-label">Continue</span>
          <span className="gc-btn-arrow" aria-hidden="true">
            <ArrowRight size={17} strokeWidth={1.6} />
          </span>
        </button>
      </div>
    </div>
  );
}