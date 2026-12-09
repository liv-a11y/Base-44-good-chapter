const CLOSED = /```suggestions\s*([\s\S]*?)```/i;
// While the reply is still streaming, the block has no closing fence yet.
const OPEN = /```suggestions\s*([\s\S]*)$/i;
const FIELDS = ["name", "what", "why", "band", "find"];

const clean = (idea) =>
  idea && typeof idea.name === "string" && idea.name.trim()
    ? {
        name: idea.name.trim().slice(0, 120),
        what: (idea.what || "").toString().trim().slice(0, 200),
        why: (idea.why || "").toString().trim().slice(0, 400),
        band: (idea.band || "").toString().trim().slice(0, 60),
        find: (idea.find || "").toString().trim().slice(0, 80),
      }
    : null;

// The usual ways a model gets the block slightly wrong, gentlest first.
const REPAIRS = [
  (raw) => raw,
  (raw) => raw.replace(/,\s*([}\]])/g, "$1"),
  (raw) => raw.replace(/[“”]/g, '"').replace(/,\s*([}\]])/g, "$1"),
];

const parse = (raw) => {
  const body = raw.trim().replace(/^json\s*/i, "");
  for (const repair of REPAIRS) {
    try {
      return JSON.parse(repair(body));
    } catch {
      // try the next repair
    }
  }
  return null;
};

/** Accepts { best, others }, { ideas: [] } or a bare array. First valid idea leads. */
const shape = (parsed) => {
  if (!parsed || typeof parsed !== "object") return null;
  let list;
  if (Array.isArray(parsed)) list = parsed;
  else if (Array.isArray(parsed.ideas)) list = parsed.ideas;
  else list = [parsed.best, ...(Array.isArray(parsed.others) ? parsed.others : [])];
  const ideas = list.map(clean).filter(Boolean);
  return ideas.length ? { best: ideas[0], others: ideas.slice(1, 3) } : null;
};

const field = (chunk, key) => {
  const found = chunk.match(new RegExp(`"${key}"\\s*:\\s*"((?:[^"\\\\]|\\\\.)*)"`));
  if (!found) return "";
  try {
    return JSON.parse(`"${found[1]}"`);
  } catch {
    return found[1];
  }
};

/** JSON that will not parse at all: read the fields out one idea at a time. */
const salvage = (raw) =>
  shape(
    raw
      .split(/(?="name"\s*:)/)
      .slice(1)
      .map((chunk) => Object.fromEntries(FIELDS.map((key) => [key, field(chunk, key)]))),
  );

/**
 * The agent ends with one fenced block of ideas. Pull it out so the message can
 * show them as cards, and keep the prose around it. A block that is slightly
 * off is repaired, one that is badly off is read field by field, and one that
 * cannot be read at all is shown as text: nothing is lost.
 */
export function splitIdeas(content = "") {
  const closed = content.match(CLOSED);
  const match = closed ?? content.match(OPEN);
  if (!match) return { text: content, ideas: null };

  const prose = content.replace(closed ? CLOSED : OPEN, "").trim();
  const ideas = shape(parse(match[1])) ?? salvage(match[1]);
  if (ideas) return { text: prose, ideas };

  // Still streaming and nothing readable yet: hold the half-written block back.
  if (!closed) return { text: prose, ideas: null };

  return { text: [prose, match[1].trim()].filter(Boolean).join("\n\n"), ideas: null };
}
