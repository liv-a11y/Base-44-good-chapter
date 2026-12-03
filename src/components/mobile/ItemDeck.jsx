import { useState } from "react";
import ChapterItem from "@/components/person/ChapterItem";

const isAnswered = (status) => status === "approved" || status === "declined";

/**
 * The list, one card at a time, so a phone reads it the way it reads a story
 * rather than a catalogue. Answers are kept here, so paging back to a card
 * still shows what the person said.
 */
export default function ItemDeck({ token, items, open, awaiting }) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});

  if (!items.length) {
    return (
      <p className="border-t border-ink/25 pt-5 text-[18px] leading-[1.4] text-ink/75">
        The list is still being put together.
      </p>
    );
  }

  const at = Math.min(index, items.length - 1);
  const item = items[at];
  const statusOf = (row) => answers[row.id] ?? row.status;
  const answered = items.filter((row) => isAnswered(statusOf(row))).length;
  const last = at === items.length - 1;

  return (
    <div>
      <div className="flex items-center justify-between">
        <span className="gc-spec text-ink/55">
          {String(at + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Previous item"
            disabled={at === 0}
            onClick={() => setIndex(at - 1)}
            className="flex h-10 w-10 items-center justify-center border border-ink text-[18px] leading-none disabled:opacity-25"
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Next item"
            disabled={last}
            onClick={() => setIndex(at + 1)}
            className="flex h-10 w-10 items-center justify-center border border-ink text-[18px] leading-none disabled:opacity-25"
          >
            →
          </button>
        </div>
      </div>

      <div className="mt-3">
        <ChapterItem
          key={item.id}
          token={token}
          item={{ ...item, status: statusOf(item) }}
          index={at}
          open={open}
          awaiting={awaiting}
          onAnswered={(status) => setAnswers((prev) => ({ ...prev, [item.id]: status }))}
        />
      </div>

      <p className="gc-label mt-4 text-ink/45">
        {answered} of {items.length} answered
      </p>
    </div>
  );
}