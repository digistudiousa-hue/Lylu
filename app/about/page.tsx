import PageShell from "@/components/PageShell";
import { SIGNUP_URL } from "@/lib/site";

export const metadata = { title: "About | Lylu" };

export default function AboutPage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-3xl px-6 pt-14 pb-10 text-center">
        <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent2">
          About
        </div>
        <h1 className="text-5xl font-bold tracking-tight text-white">
          Fewer tools. More customers.
        </h1>
        <p className="mt-6 text-lg text-muted">
          Lylu started because finding new customers had become expensive and
          complicated: a scraper here, a spreadsheet there, another tool to
          follow up. We&apos;re rebuilding it into one simple place, with fair
          pricing and no sales calls.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-12">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-border bg-panel/60 p-6">
            <div className="text-white font-semibold">What we believe</div>
            <p className="mt-2 text-sm text-muted">
              Finding customers should be simple. Your tools shouldn&apos;t fight
              you, your data should be clean and affordable, and pricing should
              be obvious. You should be able to try it in five minutes.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-panel/60 p-6">
            <div className="text-white font-semibold">Who we build for</div>
            <p className="mt-2 text-sm text-muted">
              Anyone who needs more customers, from accountants and consultants
              to agencies and local service businesses. People who want answers
              in minutes, not seat licenses and sales calls.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-panel/60 p-6">
            <div className="text-white font-semibold">What we&apos;re building</div>
            <p className="mt-2 text-sm text-muted">
              Finding leads today. The right contact, guided follow-up, and
              done-for-you outreach are on the way. We ship in weeks, not
              quarters.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-panel/60 p-6">
            <div className="text-white font-semibold">How to reach us</div>
            <p className="mt-2 text-sm text-muted">
              Real humans read every email.{" "}
              <a className="text-accent2 hover:text-white" href="mailto:support@lylu.ai">
                support@lylu.ai
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-16 text-center">
        <a
          href={SIGNUP_URL}
          className="inline-block rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/30 hover:bg-accent2"
        >
          Try Lylu free
        </a>
      </section>
    </PageShell>
  );
}
