import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { getGuestChapter, claimItem } from "@/lib/guest-fns";
import { startGuestCheckout } from "@/lib/giving-fns";
import Wordmark from "@/components/site/Wordmark";
import GuestItem from "@/components/guest/GuestItem";
import PrivateIdeas from "@/components/guest/PrivateIdeas";

export const Route = createFileRoute("/guest/$token")({
  loader: async ({ params }) => {
    const chapter = await getGuestChapter({ data: { token: params.token } });
    if (!chapter) throw notFound();
    return chapter;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.person_name ?? "A chapter"} | Good Chapter Co.` },
      {
        name: "description",
        content: "A short list they read through and said yes to. Take the one you would most like to give.",
      },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: GuestChapter,
});

function GuestChapter() {
  const chapter = Route.useLoaderData();
  const { token } = Route.useParams();
  const claim = useServerFn(claimItem);
  const checkout = useServerFn(startGuestCheckout);

  const first = (chapter.person_name || "").split(/\s+/)[0] || "their";
  const onClaim = (itemId, displayName) =>
    claim({ data: { token, item_id: itemId, display_name: displayName } });
  const onContribute = (itemId, amount) =>
    checkout({ data: { token, item_id: itemId, amount } });

  return (
    <div className="min-h-screen bg-plaster">
      <header className="bg-cobalt">
        <div className="mx-auto flex w-full max-w-[900px] flex-wrap items-center justify-between gap-4 px-6 py-5">
          <Wordmark tone="reverse" />
          <span className="gc-label text-plaster/75">Started by {chapter.starter_name}</span>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[900px] px-6 pb-24 pt-12">
        <p className="gc-label text-ink/50">{chapter.chapter_type}</p>
        <h1 className="gc-loud mt-4 text-[clamp(40px,8vw,84px)]">{first}’s chapter.</h1>

        {chapter.open ? (
          <p className="mt-6 max-w-[46ch] text-[21px] leading-[1.38] text-ink/85">
            A short list {first} read through and said yes to. Take one whole, or put something in
            toward one that takes more than one person. Nothing here was picked from a catalogue.
          </p>
        ) : (
          <p className="mt-6 max-w-[44ch] border-l border-ink pl-4 text-[21px] leading-[1.4]">
            {chapter.state === "closed"
              ? "This chapter is closed. Nothing more is needed from you."
              : chapter.accepted
                ? "This chapter has not gone out yet. Your link will work once it does."
                : "The person has not said yes to this chapter yet, so nothing is open. Your link will work once they do."}
          </p>
        )}

        {chapter.my_given > 0 ? (
          <p className="gc-label mt-6 border-l border-cobalt pl-4 text-cobalt">
            Your gift is in. Thank you.
          </p>
        ) : chapter.my_pending > 0 ? (
          <p className="gc-label mt-6 border-l border-ink/40 pl-4 text-ink/60">
            A checkout was started and not finished. Nothing was charged.
          </p>
        ) : null}

        {chapter.items.length ? (
          <>
            <div className="mt-12 flex items-baseline justify-between gap-4 border-t border-ink pt-4">
              <p className="gc-label text-ink/55">The list</p>
              <p className="gc-spec text-ink/50">
                {chapter.items.length} {chapter.items.length === 1 ? "thing" : "things"}
              </p>
            </div>
            <div className="mt-6 grid gap-6">
              {chapter.items.map((item, index) => (
                <GuestItem
                  key={item.id}
                  item={item}
                  index={index}
                  open={chapter.open}
                  checkoutReady={Boolean(chapter.checkout_ready)}
                  onClaim={onClaim}
                  onContribute={onContribute}
                />
              ))}
            </div>
          </>
        ) : (
          <p className="mt-12 border-t border-ink/25 pt-6 text-[21px] leading-[1.4] text-ink/80">
            There is nothing to give from this chapter yet.
          </p>
        )}

        {chapter.open ? <PrivateIdeas token={token} /> : null}

        <p className="gc-label mt-12 text-ink/45">
          A friend started this. {first} approved every item here. Nobody asked.
        </p>
        <p className="gc-label mt-2 text-ink/35">Good Chapter Co.</p>
        <Link to="/m/guest/$token" params={{ token }} className="gc-label gc-link mt-6 inline-block">
          Open the phone view
        </Link>
      </main>
    </div>
  );
}