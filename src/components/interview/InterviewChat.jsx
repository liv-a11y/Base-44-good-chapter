import { useEffect, useRef, useState } from "react";
import { base44 } from "@/api/base44Client";
import MessageBubble from "@/components/interview/MessageBubble";
import InterviewComposer from "@/components/interview/InterviewComposer";

/** How much conversation a snapshot holds: more messages, or more of the reply. */
const weight = (list) => list.reduce((sum, message) => sum + 1 + (message.content?.length ?? 0), 0);

/**
 * One conversation with the interview agent, scoped to this setup session.
 * If it cannot open, the step still lets the starter continue.
 *
 * Replies arrive two ways. The live subscription streams them, but it does not
 * reach a starter who is not signed in, so the conversation is also read back
 * on a short timer while a reply is owed. Whichever holds more wins.
 */
export default function InterviewChat({ agentName, seedMessage, record, onPick, pickedName }) {
  const [conversation, setConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [error, setError] = useState("");
  const [starting, setStarting] = useState(true);
  const endRef = useRef(null);
  const owed = useRef(false);
  const lastWeight = useRef(-1);

  const take = (next) =>
    setMessages((current) => (weight(next) >= weight(current) ? next : current));

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const created = await base44.agents.createConversation({
          agent_name: agentName,
          metadata: {
            name: "Chapter interview",
            description: (record || "Ideas for one chapter. Not the list.").slice(0, 400),
          },
        });
        if (!alive) return;
        setConversation(created);
        await base44.agents.addMessage(created, { role: "user", content: seedMessage });
        owed.current = true;
      } catch {
        if (alive) {
          setError("The interview will not open right now. You can keep going and still start the chapter.");
        }
      } finally {
        if (alive) setStarting(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, [agentName, seedMessage]);

  useEffect(() => {
    if (!conversation?.id) return;
    const unsubscribe = base44.agents.subscribeToConversation(conversation.id, (data) => {
      take(data.messages ?? []);
    });
    return () => unsubscribe();
  }, [conversation?.id]);

  useEffect(() => {
    if (!conversation?.id) return;
    let alive = true;
    const read = async () => {
      if (!owed.current) return;
      try {
        const fresh = await base44.agents.getConversation(conversation.id);
        if (!alive) return;
        const list = fresh?.messages ?? [];
        take(list);
        // Done once the agent has answered and the answer has stopped growing.
        const size = weight(list);
        const answered = list.length > 0 && list[list.length - 1].role !== "user";
        if (answered && size === lastWeight.current) owed.current = false;
        lastWeight.current = size;
      } catch {
        // The next tick tries again.
      }
    };
    const timer = setInterval(read, 2000);
    return () => {
      alive = false;
      clearInterval(timer);
    };
  }, [conversation?.id]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "nearest" });
  }, [messages.length]);

  const send = async (text) => {
    if (!conversation) return;
    setError("");
    try {
      setMessages((current) => [...current, { role: "user", content: text }]);
      await base44.agents.addMessage(conversation, { role: "user", content: text });
      owed.current = true;
    } catch {
      setError("That did not send. Try once more.");
    }
  };

  const thinking = messages.length > 0 && messages[messages.length - 1].role === "user";
  // The opening brief is for the agent. The starter already answered those questions.
  const shown = messages.filter(
    (message, index) => !(index === 0 && message.role === "user" && message.content === seedMessage),
  );

  return (
    <div>
      <div className="max-h-[46vh] min-h-[220px] space-y-5 overflow-y-auto pr-1 sm:max-h-[380px]">
        {shown.map((message, index) => (
          <MessageBubble
            key={message.id ?? index}
            message={message}
            onPick={onPick}
            pickedName={pickedName}
          />
        ))}
        {starting || thinking ? (
          <p className="gc-label text-ink/45">{starting ? "Finding Tag" : "Tag is thinking"}</p>
        ) : null}
        <div ref={endRef} />
      </div>

      {error ? (
        <p className="mt-3 border-l border-clay pl-3 text-[15px] leading-[1.4] text-clay">{error}</p>
      ) : null}

      <div className="mt-4">
        <InterviewComposer disabled={!conversation || starting || thinking} onSend={send} />
      </div>
    </div>
  );
}