// Side-by-side cost comparison: the patchwork of tools Lylu replaces vs. one
// Lylu plan. The most persuasive block on the site, used on the homepage
// (right before pricing) and on /for-agencies. Keep both in sync via this file.

export default function AgencyMath() {
  return (
    <section className="reveal relative z-10 mx-auto max-w-content px-6 py-10 sm:py-16">
      <h2 className="text-center text-3xl font-bold tracking-tight text-white sm:text-4xl">
        The math.
      </h2>
      <p className="mx-auto mt-3 max-w-2xl text-center text-muted">
        Here&apos;s what most people spend to find, track, and follow up on leads,
        versus one Lylu plan that does all three.
      </p>
      <div className="mx-auto mt-8 grid max-w-5xl gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-border bg-panel/60 p-6">
          <div className="text-sm uppercase tracking-wider text-muted">The usual way</div>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li>List and data tool: <span className="text-white">$99/mo</span></li>
            <li>Email and CRM tool: <span className="text-white">$149/mo</span></li>
            <li>Hours of manual research: <span className="text-white">$300/mo</span></li>
            <li className="border-t border-border pt-2">Total: <span className="text-white font-semibold">$548/mo</span></li>
          </ul>
        </div>
        <div className="rounded-2xl border border-accent bg-gradient-to-b from-accent/10 to-transparent p-6 glow">
          <div className="text-sm uppercase tracking-wider text-accent2">With Lylu</div>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li>Lylu Launch plan: <span className="text-white">$97/mo</span></li>
            <li>1,000 fresh leads every month</li>
            <li>Find, track, and follow up in one place</li>
            <li className="border-t border-border pt-2">Total: <span className="text-white font-semibold">$97/mo</span></li>
            <li className="text-accent2">Save $451/mo, and lose the spreadsheet.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
