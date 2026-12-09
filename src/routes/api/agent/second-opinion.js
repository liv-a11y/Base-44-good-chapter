import { createFileRoute } from "@tanstack/react-router";
import { requireUserRoute } from "@/lib/auth-middleware";

/** The two models the interview can consult, by short name. */
const MODELS = {
  claude: "claude-sonnet-5",
  gpt: "gpt_6_sol",
};

const frame = (question, details) =>
  [
    "You are a second opinion for a curator choosing objects for one person. A friend is planning a gift chapter for them.",
    "Give two or three concrete objects, each specific enough to search for: object, material, size, colour, finish.",
    "One line on why each fits the person. No prices. No candles, blankets, gift cards, cash, hampers or subscription boxes.",
    "Keep it under 120 words, plain sentences, sentence case, no em dashes, no emoji.",
    details ? `What the friend said about the person: ${details}` : "",
    `What the curator wants a fresh take on: ${question}`,
  ]
    .filter(Boolean)
    .join("\n\n");

/**
 * The interview's second opinion tool. The agent calls it as the person in the
 * conversation, so a signed-in caller is required: it spends AI credits on the
 * service role and must not answer the open internet.
 */
export const Route = createFileRoute("/api/agent/second-opinion")({
  server: {
    middleware: [requireUserRoute],
    handlers: {
      POST: async ({ request, context }) => {
        const body = await request.json().catch(() => null);
        const question =
          typeof body?.question === "string" ? body.question.trim().slice(0, 600) : "";
        const details =
          typeof body?.details === "string" ? body.details.trim().slice(0, 1200) : "";

        if (question.length < 3) {
          return Response.json({ error: "Ask a question" }, { status: 400 });
        }

        const model = MODELS[body?.model] ?? MODELS.claude;
        const answer = await context
          .getBase44()
          .asServiceRole.integrations.Core.InvokeLLM({ prompt: frame(question, details), model });

        return Response.json({ answer: String(answer ?? "").slice(0, 2000) });
      },
    },
  },
});