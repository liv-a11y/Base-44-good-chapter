import { createFileRoute, notFound } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { getGuestChapter, claimItem } from "@/lib/guest-fns";
import { startGuestCheckout } from "@/lib/giving-fns";
import MobileShell from "@/components/mobile/MobileShell";
import GuestItem from "@/components/guest/GuestItem";
import PrivateIdeas from "@/components/guest/PrivateIdeas";

export const Route = createFileRoute("/m/guest/$token")({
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
  component: MobileGuestChapter,
});

function MobileGuestChapter() {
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
    <MobileShell
      tone="cobalt"
      label={`Started by ${chapter.starter_name}`}
      bottom={<GuestBar chapter={chapter} />}
    >
      <p className="gc-label text-ink/50">{chapter.chapter_type}</p>
      <h1 className="gc-loud mt-3 text-[36px]">{first}’s chapter.</h1>

      {chapter.open ? (
        <p className="mt-4 text-[18px] leading-[1.42] text-ink/85">
          A short list {first} read through and said yes to. Take one whole, or put something in
          toward one that takes more than one person.
        </p>
      ) : (
        <p className="mt-4 border-l border-ink pl-3 text-[17px] leading-[1.4]">
          {chapter.state === "closed"
            ? "This chapter is closed. Nothing more is needed from you."
            : chapter.accepted
              ? "This chapter has not gone out yet. Your link will work once it does."
              : "The person has not said yes to this chapter yet, so nothing is open. Your link will work once they do."}
        </p>
      )}

      {chapter.my_given > 0 ? (
        <p className="gc-label mt-5 border-l border-cobalt pl-3 text-cobalt">
          Your gift is in. Thank you.
        </p>
      ) : chapter.my_pending > 0 ? (
        <p className="gc-label mt-5 border-l border-ink/40 pl-3 text-ink/60">
          A checkout was started and not finished. Nothing was charged.
        </p>
      ) : null}

      {chapter.items.length ? (
        <>
          <div className="mt-8 flex items-baseline justify-between border-t border-ink pt-3">
            <span className="gc-label text-ink/55">The list</span>
            <span className="gc-spec text-ink/50">
              {chapter.items.length} {chapter.items.length === 1 ? "thing" : "things"}
            </span>
          </div>
          <div className="mt-4 grid gap-4">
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
        <p className="mt-8 border-t border-ink/25 pt-5 text-[18px] leading-[1.4] text-ink/75">
          There is nothing to give from this chapter yet.
        </p>
      )}

      {chapter.open ? <PrivateIdeas token={token} /> : null}

      <p className="gc-label mt-8 text-ink/45">
        A friend started this. {first} approved every item here. Nobody asked.
      </p>
      <p className="gc-label mt-2 text-ink/35">Good Chapter Co.</p>
    </MobileShell>
  );
}

function GuestBar({ chapter }) {
  const given = chapter.my_given > 0;

  return (
    <div className="flex items-center justify-between gap-3">
      <span className={`gc-label ${given ? "text-cobalt" : "text-ink/50"}`}>
        {given ? "Your gift is in" : chapter.open ? "Nothing given yet" : "Nothing open"}
      </span>
      <span className="gc-spec text-ink/50">{chapter.items.length} on the list</span>
    </div>
  );
}