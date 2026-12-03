import Wordmark from "@/components/site/Wordmark";

/**
 * The phone shell: a pinned app bar, a scrolling body, and a bar at the bottom
 * that holds the one action the screen is for. Everything sits in a single
 * narrow column, so the chapter reads the same on a phone as in the preview.
 */
export default function MobileShell({ tone = "ink", label, children, bottom }) {
  const bar = tone === "cobalt" ? "bg-cobalt" : "bg-ink";

  return (
    <div className="min-h-screen bg-plaster">
      <div className="mx-auto flex min-h-screen w-full max-w-[480px] flex-col bg-plaster sm:border-x sm:border-ink">
        <header className={`sticky top-0 z-20 ${bar}`}>
          <div className="flex items-center justify-between gap-3 px-5 py-3">
            <Wordmark tone="reverse" size="sm" />
            <span className="gc-label shrink-0 text-plaster/75">{label}</span>
          </div>
        </header>

        <main className="flex-1 px-5 pb-10 pt-6">{children}</main>

        {bottom ? (
          <div className="sticky bottom-0 z-20 border-t border-ink bg-plaster px-5 pb-[max(12px,env(safe-area-inset-bottom))] pt-3">
            {bottom}
          </div>
        ) : null}
      </div>
    </div>
  );
}