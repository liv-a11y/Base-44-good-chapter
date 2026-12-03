import { createFileRoute, Link } from "@tanstack/react-router";
import { CAN_SEE, FIELD_LABEL, ROLES, TRANSITIONS } from "@/lib/roles";

const title = "Who sees what. Good Chapter, Co.";
const description =
  "One rule: the person holds the final say, and nobody who funds a chapter sees their address or their choices.";

export const Route = createFileRoute("/_site/partners/roles")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: RolesPage,
});

const roles = Object.keys(ROLES);
const fields = Object.keys(FIELD_LABEL);

const PROMISES = [
  {
    n: "01",
    title: "The person decides.",
    body: "Nothing reaches a guest until they have read the list and said yes. They can cut a thing, keep a thing, or send the whole chapter back.",
  },
  {
    n: "02",
    title: "Whoever pays sees counts, not lives.",
    body: "An employer or an agent sees how many chapters, what was spent, and where the giving went. Never a name, a reason, or an address.",
  },
  {
    n: "03",
    title: "The desk is staff only.",
    body: "The Good Chapter desk can see a chapter to build and ship it. Every action it takes is logged, and it is never part of the public site.",
  },
];

function RolesPage() {
  return (
    <>
      <section className="border-b border-ink">
        <div className="mx-auto max-w-6xl px-6 py-14 md:py-20">
          <p className="gc-label text-ink/65">Privacy and roles</p>
          <h1 className="mt-6 max-w-[16ch] text-[36px] leading-[1.04] sm:text-[58px]">
            who sees what.
          </h1>
          <p className="mt-6 max-w-[46rem] text-[19px] leading-[1.45] text-ink/85">
            A chapter only works if the person trusts it. So the rules are short, and they do not
            bend for whoever is paying.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14 md:py-20">
        <div className="grid gap-9 border-t border-ink pt-8 md:grid-cols-3 md:gap-12">
          {PROMISES.map((promise) => (
            <div key={promise.n}>
              <span className="gc-spec text-ink/55">{promise.n}</span>
              <h2 className="mt-3 text-[24px] leading-[1.1]">{promise.title}</h2>
              <p className="mt-3 text-[18px] leading-[1.45] text-ink/85">{promise.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 max-w-[52ch] text-[19px] leading-[1.45]">
          Pool money is drawn only when the person approves. A quiet close returns it to the pool.
        </p>
      </section>

      <section className="border-y border-ink bg-paper">
        <div className="mx-auto max-w-6xl px-6 py-14 md:py-20">
          <h2 className="max-w-[24ch] text-[26px] leading-[1.08] sm:text-[34px]">
            the whole thing, if you want to read it.
          </h2>
          <p className="mt-4 max-w-[46ch] text-[17px] leading-[1.45] text-ink/70">
            Seven roles, what each one can see, and how a chapter moves from one state to the next.
          </p>

          <details className="mt-9 border-t border-ink pt-5">
            <summary className="gc-label cursor-pointer text-ink/70 hover:text-cobalt">
              Who can see what
            </summary>
            <div className="mt-5 overflow-x-auto border border-ink/25 bg-plaster">
              <table className="w-full min-w-[720px] text-[15px]">
                <thead>
                  <tr className="border-b border-ink">
                    <th className="p-3 text-left font-normal">
                      <span className="gc-label text-ink/60">Information</span>
                    </th>
                    {roles.map((r) => (
                      <th key={r} className="p-3 font-normal">
                        <span className="gc-label text-ink/60">{ROLES[r].label}</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {fields.map((f) => (
                    <tr key={f} className="border-b border-ink/15 last:border-0">
                      <td className="p-3 text-ink/85">{FIELD_LABEL[f]}</td>
                      {roles.map((r) => {
                        const yes = CAN_SEE[r].includes(f);
                        return (
                          <td key={r} className="p-3 text-center">
                            <span aria-hidden="true" className={yes ? "text-ink" : "text-ink/25"}>
                              {yes ? "●" : "·"}
                            </span>
                            <span className="sr-only">{yes ? "Yes" : "No"}</span>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>

          <details className="mt-6 border-t border-ink pt-5">
            <summary className="gc-label cursor-pointer text-ink/70 hover:text-cobalt">
              How a chapter moves
            </summary>
            <ol className="mt-5 grid gap-2">
              {TRANSITIONS.map((t) => (
                <li
                  key={t.from + t.to}
                  className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-ink/15 pb-2 text-[16px]"
                >
                  <span className="text-ink">
                    {t.from.replace(/_/g, " ")} to {t.to.replace(/_/g, " ")}
                  </span>
                  <span className="text-ink/65">
                    only{" "}
                    {ROLES[t.by].label.toLowerCase().startsWith("the ")
                      ? ""
                      : "the "}
                    {ROLES[t.by].label.toLowerCase()}.
                  </span>
                </li>
              ))}
            </ol>
          </details>

          <details className="mt-6 border-t border-ink pt-5">
            <summary className="gc-label cursor-pointer text-ink/70 hover:text-cobalt">
              The seven roles
            </summary>
            <dl className="mt-5 grid gap-5 sm:grid-cols-2">
              {roles.map((r) => (
                <div key={r} className="border-b border-ink/15 pb-4">
                  <dt className="gc-label text-ink/60">{ROLES[r].label}</dt>
                  <dd className="mt-2 text-[17px] leading-[1.4] text-ink/85">{ROLES[r].who}</dd>
                  <dd className="mt-1 text-[16px] leading-[1.4] text-ink/60">{ROLES[r].access}</dd>
                </div>
              ))}
            </dl>
          </details>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14 md:py-20">
        <p className="max-w-[26ch] text-[26px] leading-[1.1] sm:text-[34px]">
          the person holds the final say. that is the whole product.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
          <Link to="/" hash="invite" className="gc-btn">
            <span className="gc-btn-label">Request an invitation</span>
          </Link>
          <Link
            to="/privacy"
            className="text-[18px] underline underline-offset-[6px] hover:text-cobalt"
          >
            Read the privacy note
          </Link>
        </div>
      </section>
    </>
  );
}