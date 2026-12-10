import { useState } from "react";
import { ArrowUp } from "lucide-react";

export default function InterviewComposer({ disabled, onSend }) {
  const [text, setText] = useState("");

  const send = () => {
    const value = text.trim();
    if (!value || disabled) return;
    setText("");
    onSend(value);
  };

  return (
    <div className="flex items-end gap-2 border-t border-ink/30 pt-3">
      <textarea
        className="gc-input min-h-[56px] flex-1 resize-none py-3 text-[17px]"
        rows={2}
        maxLength={600}
        placeholder="Type your answer"
        aria-label="Your answer"
        value={text}
        disabled={disabled}
        onChange={(event) => setText(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault();
            send();
          }
        }}
      />
      <button
        type="button"
        onClick={send}
        disabled={disabled || !text.trim()}
        aria-label="Send"
        className="gc-label mb-1 mr-1 flex h-[56px] w-[56px] shrink-0 items-center justify-center border border-ink bg-cobalt text-plaster shadow-[4px_4px_0_#651C1A] transition-[transform,box-shadow,background-color] hover:bg-ink active:translate-x-[3px] active:translate-y-[3px] active:shadow-[1px_1px_0_#651C1A] disabled:bg-transparent disabled:text-ink disabled:opacity-35 disabled:shadow-none"
      >
        <ArrowUp size={18} strokeWidth={1.8} />
      </button>
    </div>
  );
}