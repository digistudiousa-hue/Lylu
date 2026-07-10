import DashboardMock from "@/components/DashboardMock";
import PricingGrid from "@/components/PricingGrid";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Stories from "@/components/Stories";
import BuiltOn from "@/components/BuiltOn";
import Verticals from "@/components/Verticals";
import Comparison from "@/components/Comparison";
import LogoReel from "@/components/LogoReel";
import AgencyMath from "@/components/AgencyMath";
import { SIGNUP_URL } from "@/lib/site";

const roadmap = [
  { name: "Find leads", desc: "Search any business and get its name, phone, website, rating, and socials, ready to use.", eta: "" },
  { name: "The right contact", desc: "The person to reach out to, with their role and email.", eta: "Q4 2026" },
  { name: "Guided follow-up", desc: "Ready-to-send messages written for each lead, so you always know what to say next.", eta: "Q4 2026" },
  { name: "Done for you", desc: "We run the outreach and follow-up for you, start to finish.", eta: "Q4 2026" },
];

const faqs = [
  {
    q: "Where do the leads come from?",
    a: "Public business listings on Google Maps. Search any type of business in any location and get a clean, organized list with phone number, website, rating, and social links attached.",
  },
  {
    q: "Do I need to be technical to use it?",
    a: "Not at all. If you can type what you're looking for and where, you can use Lylu. No setup, no complicated integrations, no spreadsheets to wrangle.",
  },
  {
    q: "Can I keep track of who I've contacted?",
    a: "Yes. Every lead lives in your dashboard with a status you control: new, contacted, following up, won. Nothing falls through the cracks.",
  },
  {
    q: "How do I follow up?",
    a: "You can reach out and follow up right inside Lylu, or send your leads to the email and CRM tools you already use. Either way, your whole list stays organized in one place.",
  },
  {
    q: "How much does it cost?",
    a: "Plans start at 10 cents a lead, and your first 50 are free with no credit card. One lead is one business record with everything attached, and there are no hidden fees.",
  },
  {
    q: "Is the information up to date?",
    a: "Every search runs against live listings, so you're seeing current information, not a stale download from months ago.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Yes, one click from your dashboard, no phone call. Unused monthly credits reset each cycle; top-up credits never expire.",
  },
];

const steps = [
  { n: "01", t: "Find", d: "Search any type of business, anywhere. Get a clean list with phone, website, rating, and socials attached." },
  { n: "02", t: "Track", d: "Every lead lands in your dashboard, organized and tracked by status, so you always know who's next." },
  { n: "03", t: "Follow up", d: "Reach out and follow up right inside Lylu, or send your leads to the tools you already use." },
];

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0 grid-bg" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[600px] bg-grid-fade" />

      <Nav />

      {/* HERO */}
      <section className="relative z-10 mx-auto max-w-content px-6 pt-6 pb-10 text-center sm:pt-10 sm:pb-16">
        <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-panel/60 px-3 py-1 text-xs text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-accent2" />
          Find, track, and follow up in one place
        </div>
        <h1 className="mx-auto max-w-4xl text-balance text-5xl font-bold tracking-tight text-white sm:text-6xl">
          Your next customer is{" "}
          <span className="bg-gradient-to-r from-accent2 to-accent bg-clip-text text-transparent">
            already on the map.
          </span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-pretty text-lg text-muted">
          Find them, reach out, and follow up until they say yes. Every lead
          stays in one place, so more of them become paying customers.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
          <a
            href={SIGNUP_URL}
            className="rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/30 hover:bg-accent2"
          >
            Start free, 50 leads on us
          </a>
          <a
            href="#how-it-works"
            className="text-sm font-semibold text-muted hover:text-white"
          >
            See how it works →
          </a>
        </div>
        <p className="mt-3 text-xs text-muted">No credit card. Cancel anytime.</p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          <span className="text-[10px] uppercase tracking-widest text-muted">
            Built on
          </span>
          {["Stripe", "Clerk", "Supabase", "Vercel"].map((n) => (
            <span key={n} className="text-sm font-semibold text-white/60">
              {n}
            </span>
          ))}
        </div>

        <div className="mt-8 sm:mt-10">
          <DashboardMock />
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="relative z-10 border-y border-border bg-panel/30">
        <div className="mx-auto grid max-w-content grid-cols-2 gap-6 px-6 py-6 sm:py-8 md:grid-cols-4">
          {[
            ["Any industry", "accountants to agencies"],
            ["Any location", "every city, one search"],
            ["$0.10", "per lead, first 50 free"],
            ["One place", "find, track, follow up"],
          ].map(([n, l]) => (
            <div key={l} className="text-center">
              <div className="text-2xl font-bold text-white">{n}</div>
              <div className="text-xs uppercase tracking-wider text-muted">{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* PROBLEM */}
      <section className="reveal relative z-10 mx-auto max-w-4xl px-6 py-10 sm:py-16 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Getting new customers shouldn&apos;t take five tools and a spreadsheet.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted">
          Most people juggle a list tool, a spreadsheet, an email app, and a
          reminder somewhere, then still lose track of who they followed up with.
          Lylu puts finding, tracking, and following up in one simple place.
        </p>
      </section>

      {/* SOLUTION / PRODUCT */}
      <section id="product" className="reveal relative z-10 mx-auto max-w-content px-6 py-10 sm:py-16">
        <div className="text-center">
          <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent2">
            How it works
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Find them. Track them. Win them.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted">
            Search for the businesses you want as customers, keep every lead
            organized, and follow up until they say yes. All in one place.
          </p>
        </div>

        <div id="how-it-works" className="mt-8 rounded-2xl border border-border bg-panel/40 p-5 sm:mt-10 sm:p-6">
          <div className="grid gap-6 md:grid-cols-3">
            {steps.map((s, i) => (
              <div key={s.n} className="relative">
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent/15 text-sm font-bold text-accent2">
                    {s.n}
                  </span>
                  <span className="text-white font-semibold">{s.t}</span>
                </div>
                <p className="mt-3 text-sm text-muted">{s.d}</p>
                {i < steps.length - 1 && (
                  <div className="absolute right-0 top-4 hidden text-muted md:block">→</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WORKS WITH */}
      <LogoReel />

      {/* DIFFERENTIATION */}
      <Comparison />

      {/* PROOF */}
      <Stories />

      {/* BREADTH */}
      <Verticals />

      {/* ROADMAP */}
      <section id="roadmap" className="reveal relative z-10 mx-auto max-w-content px-6 py-10 sm:py-16">
        <div className="text-center">
          <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent2">
            What&apos;s coming
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            From first search to closed deal.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted">
            Start finding leads today. The right contact, guided follow-up, and
            done-for-you outreach are on the way, and early users lock in launch
            pricing.
          </p>
        </div>

        {/* Live now */}
        {(() => {
          const live = roadmap[0];
          return (
            <div className="mt-8 sm:mt-10 rounded-2xl border border-accent/60 bg-accent/5 p-6 glow">
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-accent px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                  Live now
                </span>
                <span className="text-xs font-mono text-muted">01</span>
              </div>
              <div className="mt-4 text-xl font-bold text-white sm:text-2xl">{live.name}</div>
              <div className="mt-1 text-muted">{live.desc}</div>
              <a
                href={SIGNUP_URL}
                className="mt-5 inline-block rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-accent/30 hover:bg-accent2"
              >
                Start free, 50 leads on us
              </a>
            </div>
          );
        })()}

        {/* Coming soon */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {roadmap.slice(1).map((p, i) => (
            <div
              key={p.name}
              className="rounded-xl border border-border bg-panel/40 p-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-muted">0{i + 2}</span>
                <span className="rounded-full border border-border px-2 py-0.5 text-[10px] uppercase tracking-wider text-muted">
                  {p.eta}
                </span>
              </div>
              <div className="mt-2 text-sm font-semibold text-white">{p.name}</div>
              <div className="mt-1 text-xs text-muted">{p.desc}</div>
              <a
                href={`mailto:hello@lylu.ai?subject=${encodeURIComponent(
                  `Waitlist: ${p.name}`
                )}&body=${encodeURIComponent(
                  `I'd like early access to ${p.name} when it ships.`
                )}`}
                className="mt-3 block w-full rounded-md border border-border bg-bg/40 py-1.5 text-center text-xs text-white hover:border-accent"
              >
                Join waitlist
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* SAVINGS */}
      <AgencyMath />

      {/* TRUST */}
      <BuiltOn />

      {/* PRICING */}
      <section id="pricing" className="reveal relative z-10 mx-auto max-w-content px-6 py-10 sm:py-16">
        <div className="text-center">
          <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent2">
            Pricing
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Simple pricing. Pay for what you use.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted">
            Start with 50 free leads. Upgrade when you&apos;re ready. No seats,
            no contracts, cancel anytime.
          </p>
        </div>
        <div className="mt-10">
          <PricingGrid />
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="reveal relative z-10 mx-auto max-w-3xl px-6 py-10 sm:py-16">
        <div className="text-center">
          <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent2">
            FAQ
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Questions, answered.
          </h2>
        </div>
        <div className="mt-8 divide-y divide-border rounded-2xl border border-border bg-panel/40">
          {faqs.map((f) => (
            <details key={f.q} className="group p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between text-white">
                <span className="font-medium">{f.q}</span>
                <span className="text-accent2 transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="reveal relative z-10 mx-auto max-w-4xl px-6 py-10 sm:py-16">
        <div className="rounded-3xl border border-accent/40 bg-gradient-to-br from-accent/15 via-panel to-bg p-8 text-center glow">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Find your next customer today.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted">
            Start with 50 free leads, no card. Build your first list in the next
            five minutes.
          </p>
          <a
            href={SIGNUP_URL}
            className="mt-7 inline-block rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/30 hover:bg-accent2"
          >
            Start free
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
