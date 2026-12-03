import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getChapterByToken } from "@/lib/server-fns";
import MobileShell from "@/components/mobile/MobileShell";
import ItemDeck from "@/components/mobile/ItemDeck";

export const Route = createFileRoute("/m/chapter/$token")({
  loader: async ({ params }) => {
    const chapter = await getChapterByToken({ data: { token: params.token } });
    if (!chapter) throw notFound();
    return chapter;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.person_name ?? "Your chapter"} | Good Chapter Co.` },
      {
        name: "description",
        content: "Your chapter, one item at a time, each with the reason it was chosen.",
      },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: MobileChapter,
});

function MobileChapter() {
  const chapter = Route.useLoaderData();
  const { token } = Route.useParams();
  const first = (chapter.person_name || "").split(/\s+/)[0] || "You";

  return (
    <MobileShell label="Your private link" bottom={<ChapterBar chapter={chapter} />}>
      <p className="gc-label text-ink/50">{chapter.chapter_type}</p>
      <h1 className="gc-loud mt-3 text-[38px]">this is yours.</h1>
      <p className="mt-4 text-[18px] leading-[1.42] text-ink/85">
        {first}, a short list, chosen one at a time, each with the reason it was chosen for you.
        Nothing reaches your guests until you have answered.
      </p>

      {chapter.await_answer ? (
        <div className="mt-5 border border-ink bg-paper p-4">
          <p className="gc-label text-ink/50">Your answer first</p>
          <p className="mt-2 text-[18px] leading-[1.38] text-ink">
            Say yes and the list opens to the people you named. Send it back and nothing goes out at
            all.
          </p>
        </div>
      ) : null}

      {chapter.person_decision === "accepted" ? (
        <p className="gc-label mt-5 border-l border-cobalt pl-3 text-cobalt">
          You said yes{chapter.decided_on ? ` on ${chapter.decided_on}` : ""}. It is open to the
          people you named.
        </p>
      ) : null}

      {chapter.person_decision === "declined" ? (
        <p className="mt-5 border-l border-ink pl-3 text-[17px] leading-[1.4]">
          You sent this back{chapter.decided_on ? ` on ${chapter.decided_on}` : ""}. Nothing went to
          the guests.
        </p>
      ) : null}

      {chapter.story_line ? (
        <p className="mt-6 border-l border-ink pl-3 font-heading text-[22px] leading-[1.18]">
          {chapter.story_line}
        </p>
      ) : null}

      <div className="mt-8 flex items-baseline justify-between border-t border-ink pt-3">
        <span className="gc-label text-ink/55">The list</span>
        <span className="gc-spec text-ink/50">
          {chapter.items.length} {chapter.items.length === 1 ? "thing" : "things"}
        </span>
      </div>

      <div className="mt-4">
        <ItemDeck
          token={token}
          items={chapter.items}
          open={chapter.answers_open}
          awaiting={chapter.await_answer}
        />
      </div>

      <p className="gc-label mt-8 text-ink/45">
        Keep this link to yourself. It is the only copy.
      </p>
    </MobileShell>
  );
}

function ChapterBar({ chapter }) {
  if (chapter.await_answer) {
    return (
      <div className="flex flex-col gap-2">
        <Link
          to="/decide/$token/$answer"
          params={{ token: chapter.accept_token, answer: "accept" }}
          className="gc-btn w-full justify-between"
        >
          <span className="gc-btn-label">Accept it</span>
          <span className="gc-btn-arrow" aria-hidden="true">
            →
          </span>
        </Link>
        <Link
          to="/decide/$token/$answer"
          params={{ token: chapter.decline_token, answer: "decline" }}
          className="gc-label block border border-ink px-4 py-3 text-center"
        >
          Send it back
        </Link>
      </div>
    );
  }

  return (
    <p className="gc-label text-ink/45">
      {chapter.person_decision === "declined"
        ? "Sent back. Nothing went out."
        : "Your answers save as you go."}
    </p>
  );
}