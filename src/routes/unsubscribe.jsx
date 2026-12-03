import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import Wordmark from "@/components/site/Wordmark";

export const Route = createFileRoute("/unsubscribe")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Unsubscribe | Good Chapter Co." },
      { name: "description", content: "Take your address off the Good Chapter Co. list." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: UnsubscribePage,
});

/** Checking, done, preview, a link that will not work, or a call that failed. */
const COPY = {
  checking: {
    loud: "one moment.",
    body: "Taking your address off the list.",
  },
  done: {
    loud: "off the list.",
    body: "Nothing more from us about the work. Receipts, replies and anything to do with a chapter you started still arrive.",
  },
  preview: {
    loud: "off the list.",
    body: "Nothing more from us about the work. Receipts, replies and anything to do with a chapter you started still arrive.",
  },
  invalid: {
    loud: "that link is spent.",
    body: "It may have been used already, or it arrived incomplete. If notes keep coming, reply to one and we will take you off by hand.",
  },
  failed: {
    loud: "we could not reach the list.",
    body: "Nothing changed. Try the link again in a moment.",
  },
};

function UnsubscribePage() {
  const [status, setStatus] = useState("checking");
  const [token, setToken] = useState("");

  const send = async (value) => {
    setStatus("checking");
    try {
      const response = await fetch("/api/app-emails/unsubscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: value }),
      });
      if (response.ok) return setStatus("done");
      if (response.status === 400) return setStatus("invalid");
      return setStatus("failed");
    } catch {
      return setStatus("failed");
    }
  };

  useEffect(() => {
    const found = new URLSearchParams(window.location.hash.slice(1)).get("token");
    // The editor frames this page, so a preview without a token is not a bad link.
    const preview =
      window.self !== window.top || /^preview(-sandbox)?--/.test(window.location.hostname);
    if (!found) {
      setStatus(preview ? "preview" : "invalid");
      return;
    }
    setToken(found);
    send(found);
  }, []);

  const copy = COPY[status];

  return (
    <div className="flex min-h-screen flex-col bg-plaster px-6 py-10">
      <Wordmark />

      <main className="mx-auto flex w-full max-w-[560px] flex-1 flex-col justify-center py-16">
        <div className="border-t border-ink pt-6">
          <div className="flex items-baseline justify-between gap-4">
            <p className="gc-label text-ink/55">The list</p>
            {status === "preview" ? (
              <span className="gc-sticker">Preview</span>
            ) : (
              <p className="gc-spec text-ink/45">Good Chapter Co.</p>
            )}
          </div>

          <h1 className="gc-loud mt-6 text-[clamp(40px,9vw,64px)]">{copy.loud}</h1>
          <p className="mt-5 max-w-[44ch] text-[21px] leading-[1.38] text-ink/85">{copy.body}</p>

          {status === "failed" ? (
            <button type="button" className="gc-btn mt-8" onClick={() => send(token)}>
              <span className="gc-btn-label">Try again</span>
            </button>
          ) : null}
        </div>
      </main>

      <p className="gc-label mx-auto w-full max-w-[560px] text-ink/35">
        A short list, chosen by hand, for one person. Good Chapter Co.
      </p>
    </div>
  );
}