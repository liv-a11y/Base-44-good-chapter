import { useState } from "react";
import { Image } from "@/components/ui/image";
import DrawingPlaceholder from "@/components/site/DrawingPlaceholder";
import ClaimForm from "@/components/guest/ClaimForm";
import PoolProgress from "@/components/guest/PoolProgress";
import PoolForm from "@/components/guest/PoolForm";

const money = (value) => (value == null ? "" : `$${Number(value).toLocaleString("en-US")}`);

/** One of the eight that the person approved, with a guest's way to give it. */
export default function GuestItem({ item, index, open, checkoutReady, onClaim, onContribute }) {
  const [claim, setClaim] = useState(item.claim);
  const [asking, setAsking] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const pooled = item.giving_mode === "pool";
  const remaining = Math.max(0, (item.pool_target || 0) - (item.collected || 0));

  const take = async (displayName) => {
    setSaving(true);
    setError("");
    try {
      const result = await onClaim(item.id, displayName);
      if (!result?.ok) {
        setError("That one has just been taken. Open a fresh one.");
        return;
      }
      setClaim({ display_name: displayName, mine: true });
      setAsking(false);
    } catch {
      setError("That did not save. Open your link again and try once more.");
    } finally {
      setSaving(false);
    }
  };

  const contribute = async (amount) => {
    setSaving(true);
    setError("");
    try {
      const result = await onContribute(item.id, amount);
      if (result?.url) {
        window.location.href = result.url;
        return;
      }
      setError(
        result?.reason === "full"
          ? "That one filled up just now."
          : "Checkout could not open. Try once more.",
      );
    } catch {
      setError("Checkout could not open. Try once more.");
    } finally {
      setSaving(false);
    }
  };

  const mine = claim?.mine;
  const takenBy = claim && !claim.mine ? claim.display_name || "Someone who cares" : "";

  return (
    <article className="border border-ink bg-paper">
      <div className="grid sm:grid-cols-[minmax(0,38%)_1fr]">
        <div className="border-b border-ink sm:border-b-0 sm:border-r">
          {item.photo_url ? (
            <Image
              src={item.photo_url}
              alt={item.name}
              className="h-56 w-full sm:h-full sm:min-h-[260px]"
            />
          ) : (
            <DrawingPlaceholder
              label="Drawing to come"
              className="h-56 w-full border-0 sm:h-full sm:min-h-[260px]"
            />
          )}
        </div>

        <div className="flex flex-col p-5 sm:p-6">
          <div className="flex items-baseline justify-between gap-3">
            <p className="gc-spec text-ink/50">{String(index + 1).padStart(2, "0")}</p>
            <span className="gc-spec shrink-0 text-ink">
              {pooled ? `${money(item.pool_target)} together` : money(item.price)}
            </span>
          </div>

          <h2 className="mt-2 text-[26px] leading-[1.05]">{item.name}</h2>

          {item.why ? (
            <p className="mt-3 text-[19px] leading-[1.42] text-ink/85">{item.why}</p>
          ) : null}

          {item.source_url ? (
            <a
              href={item.source_url}
              target="_blank"
              rel="noreferrer"
              className="gc-label gc-link mt-3 self-start pb-0.5 text-[13px]"
            >
              {item.source ? `Find it at ${item.source}` : "Find it"}
            </a>
          ) : item.source ? (
            <span className="gc-label mt-3 text-ink/45">{item.source}</span>
          ) : null}

          <div className="mt-auto pt-5">
            {pooled ? (
              <>
                <PoolProgress
                  collected={item.collected || 0}
                  target={item.pool_target || 0}
                  givers={item.givers || 0}
                />
                {item.my_amount > 0 ? (
                  <p className="gc-label mt-2 text-cobalt">You put in {money(item.my_amount)}</p>
                ) : item.my_pending > 0 ? (
                  <p className="gc-label mt-2 text-ink/50">
                    A {money(item.my_pending)} checkout was not finished.
                  </p>
                ) : null}
                {!open ? (
                  <p className="gc-label mt-4 text-ink/40">Not open</p>
                ) : remaining <= 0 ? (
                  <p className="gc-label mt-4 text-cobalt">Full, and on its way to them</p>
                ) : (
                  <PoolForm
                    remaining={remaining}
                    ready={checkoutReady}
                    saving={saving}
                    error={error}
                    onContribute={contribute}
                  />
                )}
              </>
            ) : claim ? (
              <div className="border-t border-ink/25 pt-4">
                <p className={`gc-label ${mine ? "text-cobalt" : "text-ink/45"}`}>
                  {mine ? "Yours to give" : "Taken"}
                </p>
                <p className="mt-1 text-[19px] leading-[1.3] text-ink/80">
                  {mine ? `From ${claim.display_name || "Someone who cares"}` : takenBy}
                </p>
              </div>
            ) : !open ? (
              <p className="gc-label text-ink/40">Not open</p>
            ) : checkoutReady ? (
              <button
                type="button"
                className="gc-btn w-full justify-between"
                disabled={saving}
                onClick={() => contribute()}
              >
                <span className="gc-btn-label">
                  {saving ? "Opening checkout" : "Buy this one"}
                </span>
                <span className="gc-btn-arrow" aria-hidden="true">
                  →
                </span>
              </button>
            ) : asking ? (
              <ClaimForm
                saving={saving}
                error={error}
                onClaim={take}
                onCancel={() => setAsking(false)}
              />
            ) : (
              <button
                type="button"
                className="gc-btn w-full justify-between"
                onClick={() => setAsking(true)}
              >
                <span className="gc-btn-label">Take this one</span>
                <span className="gc-btn-arrow" aria-hidden="true">
                  →
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}