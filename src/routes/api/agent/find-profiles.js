import { createFileRoute } from "@tanstack/react-router";
import { requireUserRoute } from "@/lib/auth-middleware";

const SCHEMA = {
  type: "object",
  properties: {
    summary: {
      type: "string",
      description: "One plain sentence on what turned up, or that nothing clear did.",
    },
    candidates: {
      type: "array",
      description: "At most five possible public profiles. Empty when nothing clear turned up.",
      items: {
        type: "object",
        properties: {
          platform: { type: "string", description: "Instagram, Pinterest, LinkedIn, blog, and so on." },
          label: { type: "string", description: "The public name or handle shown on the page." },
          url: { type: "string" },
          signal: {
            type: "string",
            description: "One line on what the public page suggests about their taste. No sensitive detail.",
          },
          confidence: { type: "string", enum: ["possible", "likely"] },
        },
        required: ["platform", "label", "url", "signal", "confidence"],
      },
    },
  },
  required: ["summary", "candidates"],
};

const frame = (name, email, details) =>
  [
    "Search the public web for pages that might be the social profiles of one person, so a curator can tailor gift ideas for them.",
    "Look only at public, indexed pages: Instagram, Pinterest, LinkedIn public profiles, a personal site or blog, Goodreads, Letterboxd, a public Spotify profile.",
    "Rules you must follow:",
    "- Public, indexed pages only. Never sign in, never open login gated content, never use a reverse email lookup service, and never try account recovery or password reset to confirm an account.",
    "- Use the email only as literal text in a public search. Never use it to infer an account, a workplace or an address.",
    "- Never infer or report sensitive traits: health, diagnoses, money, debt, religion, politics, sexuality, immigration, legal matters, or family trouble. If a page is mostly about any of these, leave it out.",
    "- Every match is a possibility, not a fact. Say 'possible' unless the page plainly belongs to this person.",
    "- Only include a page when the name on it matches and at least one thing on it lines up with what the friend said. A different person who shares the name is not a match: leave them out.",
    "- Leave out a page with no visible public content, and leave out anything whose link is not the profile page itself.",
    "- If nothing clear turns up, return an empty list and say so in one sentence. Do not guess.",
    name ? `Name: ${name}` : "",
    email ? `Email given by their friend, for a literal public search only: ${email}` : "",
    details ? `What their friend already said about them: ${details}` : "",
  ]
    .filter(Boolean)
    .join("\n");

/**
 * The interview's public profile tool. The agent calls it as the person in the
 * conversation, so a signed-in caller is required: it runs a web search about a
 * named person on the service role and must not answer the open internet.
 * Findings are returned to the conversation and never stored.
 */
export const Route = createFileRoute("/api/agent/find-profiles")({
  server: {
    middleware: [requireUserRoute],
    handlers: {
      POST: async ({ request, context }) => {
        const body = await request.json().catch(() => null);
        const name = typeof body?.name === "string" ? body.name.trim().slice(0, 80) : "";
        const email = typeof body?.email === "string" ? body.email.trim().slice(0, 160) : "";
        const details = typeof body?.details === "string" ? body.details.trim().slice(0, 600) : "";

        if (!name && !email) {
          return Response.json({ error: "Need a name or an email" }, { status: 400 });
        }

        const found = await context
          .getBase44()
          .asServiceRole.integrations.Core.InvokeLLM({
            prompt: frame(name, email, details),
            add_context_from_internet: true,
            model: "gemini_3_flash",
            response_json_schema: SCHEMA,
          });

        return Response.json({
          summary: String(found?.summary ?? "").slice(0, 400),
          candidates: (Array.isArray(found?.candidates) ? found.candidates : []).slice(0, 5),
        });
      },
    },
  },
});