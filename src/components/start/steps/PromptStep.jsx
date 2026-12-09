import StartQuestion from "@/components/start/StartQuestion";

export default function PromptStep({
  label,
  question,
  hint,
  placeholder,
  value,
  onChange,
  onNext,
  onBack,
  error,
}) {
  return (
    <StartQuestion
      label={label}
      question={question}
      hint={hint}
      canContinue={value.trim().length > 0}
      onSubmit={onNext}
      onBack={onBack}
      error={error}
    >
      <textarea
        className="gc-input"
        value={value}
        onChange={(event) => onChange(event.target.value.slice(0, 300))}
        placeholder={placeholder}
        rows={4}
      />
      <div className="mt-2 flex items-baseline justify-between gap-4">
        <p className="text-[15px] leading-[1.4] text-ink/55">
          Be weirdly specific. Specific is what makes it theirs.
        </p>
        <p className="gc-spec shrink-0 text-ink/50">{value.length} / 300</p>
      </div>
    </StartQuestion>
  );
}