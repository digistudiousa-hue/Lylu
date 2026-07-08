import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import BridgeCheckoutButton from "@/components/BridgeCheckoutButton";
import { getPlan } from "@/lib/plans";
import { SIGNUP_URL } from "@/lib/site";

export const metadata = { title: "Get started | Lylu" };

const nextSteps = [
  { n: "1", t: "Secure checkout", d: "Pay safely through Stripe. Your card details never touch our servers." },
  { n: "2", t: "Create your account", d: "Set up your login. It takes about a minute." },
  { n: "3", t: "Find your first leads", d: "Run your first search and start building your list right away." },
];

const bridgeFaqs = [
  { q: "Can I cancel anytime?", a: "Yes, one click from your dashboard. No phone call, no retention hoops." },
  { q: "What exactly is one lead?", a: "One business record with everything attached: phone, website, rating, and socials. No hidden fees." },
  { q: "What if I need to change plans?", a: "Upgrade, downgrade, or cancel whenever you like. Monthly credits reset each cycle; top-up credits never expire." },
  { q: "Do I have to pay to try it?", a: "No. You can start with 50 free leads and no card, then come back here when you're ready for more." },
];

export default async function GetStartedPage({
  params,
}: {
  params: Promise<{ plan: string }>;
}) {
  const { plan: planKey } = await params;

  // Free has nothing to purchase — send straight to signup.
  if (planKey === "free") redirect(SIGNUP_URL);

  const plan = getPlan(planKey);
  if (!plan || plan.key === "free") notFound();

  return (
    <PageShell>
      <section className="mx-auto max-w-4xl px-6 pt-16 pb-20">
        <Link href="/#pricing" className="text-xs text-muted hover:text-white">
          ← Back to plans
        </Link>

        <div className="mt-5 text-xs font-semibold uppercase tracking-widest text-accent2">
          You&apos;re almost in
        </div>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          You picked <span className="text-accent2">{plan.name}</span>. Here&apos;s
          exactly what you get.
        </h1>
        <p className="mt-4 max-w-2xl text-muted">
          Review your plan below, then continue to secure checkout. You can
          change or cancel anytime, with no lock-in.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-[1.1fr_1fr]">
          {/* Plan summary */}
          <div className="rounded-2xl border border-accent/50 bg-accent/5 p-6 glow">
            <div className="text-sm text-muted">{plan.name} plan</div>
            <div className="mt-2 flex items-baseline gap-1">
              <span className="text-4xl font-bold text-white">{plan.price}</span>
              <span className="text-sm text-muted">/mo</span>
            </div>
            <div className="mt-1 text-sm text-accent2">
              {plan.leads} · {plan.perLead}
            </div>
            <ul className="mt-5 space-y-2 text-sm text-muted">
              <li>✓ Find leads on any business</li>
              <li>✓ Track every lead in your dashboard</li>
              <li>✓ Follow up in-app or export anywhere</li>
              <li>✓ All filters &amp; details included</li>
              <li>✓ Cancel anytime</li>
            </ul>
            <BridgeCheckoutButton plan={plan.key as "starter" | "launch" | "pro"} />
            <Link
              href={SIGNUP_URL}
              className="mt-3 block text-center text-xs text-muted hover:text-white"
            >
              Not ready? Start with 50 free leads instead →
            </Link>
          </div>

          {/* What happens next */}
          <div className="rounded-2xl border border-border bg-panel/60 p-6">
            <div className="text-sm font-semibold text-white">What happens next</div>
            <ol className="mt-4 space-y-4">
              {nextSteps.map((s) => (
                <li key={s.n} className="flex gap-3">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent/15 text-xs font-bold text-accent2">
                    {s.n}
                  </span>
                  <div>
                    <div className="text-sm font-medium text-white">{s.t}</div>
                    <div className="text-xs text-muted">{s.d}</div>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-6 border-t border-border pt-4 text-xs text-muted">
              Payments secured by Stripe.{" "}
              <Link href="/security" className="text-accent2 hover:text-white">
                How we protect your data →
              </Link>
            </div>
          </div>
        </div>

        {/* Last-second questions */}
        <div className="mt-10 divide-y divide-border rounded-2xl border border-border bg-panel/40">
          {bridgeFaqs.map((f) => (
            <details key={f.q} className="group p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between text-white">
                <span className="text-sm font-medium">{f.q}</span>
                <span className="text-accent2 transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
