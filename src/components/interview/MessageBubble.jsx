import ReactMarkdown from "react-markdown";
import SuggestionCards from "@/components/interview/SuggestionCards";
import { splitIdeas } from "@/lib/interview-ideas";

export default function MessageBubble({ message, onPick, pickedName }) {
  if (message.role === "user") {
    return (
      <div className="flex justify-end">
        <p className="mb-1 mr-1 max-w-[85%] rotate-[0.6deg] border border-ink bg-ink px-4 py-2.5 text-[17px] leading-[1.35] text-plaster shadow-[4px_4px_0_#C1812B]">
          {message.content}
        </p>
      </div>
    );
  }

  const { text, ideas } = splitIdeas(message.content || "");

  return (
    <div className="max-w-[94%]">
      {text ? <span className="gc-tag relative z-10 mb-[-9px] ml-3 px-2 py-0.5 text-[13px]">tag</span> : null}
      {text ? (
        <div className="gc-md mb-1 mr-1 rotate-[-0.4deg] border border-ink bg-plaster px-4 pb-3 pt-4 text-[17px] leading-[1.4] shadow-[4px_4px_0_#C2402F]">
          <ReactMarkdown>{text}</ReactMarkdown>
        </div>
      ) : null}
      {ideas ? <SuggestionCards ideas={ideas} onPick={onPick} pickedName={pickedName} /> : null}
    </div>
  );
}