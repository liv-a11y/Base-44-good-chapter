import { ITEM_KINDS, LIST_MAX, LIST_MIN, readMix } from "@/lib/chapter-list";

/** The mix of a chapter at a glance. Guidance for the curator, never a gate. */
export default function MixStrip({ items }) {
  const mix = readMix(items);

  return (
    <div className="mt-4 border border-ink/25 bg-paper/60 px-4 py-3">
      <div className="flex items-baseline justify-between gap-4">
        <p className="gc-label text-ink/55">The mix</p>
        <p className="gc-spec text-ink/45">
          {mix.total} of {LIST_MIN} to {LIST_MAX}
        </p>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-3">
        {ITEM_KINDS.map((kind) => (
          <div key={kind.value}>
            <p className="gc-spec text-[22px] leading-none text-ink">
              {String(mix[kind.value]).padStart(2, "0")}
            </p>
            <p className="gc-label mt-1.5 text-ink/50">{kind.label}</p>
          </div>
        ))}
      </div>

      <p className="mt-3 text-[15px] leading-[1.4] text-ink/60">
        {mix.notes[0] ||
          "At least one that carries, at least one that takes a chore off their plate, at most one that keeps going."}
      </p>
    </div>
  );
}