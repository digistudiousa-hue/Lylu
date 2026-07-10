const stories = [
  {
    tag: "Marketing agency",
    headline: "More prospects for every client, every week.",
    steps: [
      "Search the kind of business each client wants to reach, like dentists in Miami or gyms in Chicago.",
      "Filter down to the leads worth contacting and drop the rest before you start.",
      "Track outreach per client and follow up without losing your place.",
    ],
    why: "One tool instead of a list scraper, a spreadsheet, and a separate reminder app.",
  },
  {
    tag: "Accounting firm",
    headline: "Grow your client base between busy seasons.",
    steps: [
      "Find businesses in your area that fit the clients you like to work with.",
      "Save them to your dashboard and mark who you've already reached out to.",
      "Follow up on a schedule so warm leads don't go cold.",
    ],
    why: "A simple, repeatable way to bring in new clients, no sales background needed.",
  },
  {
    tag: "Service business",
    headline: "Keep the calendar full with new work.",
    steps: [
      "Search for the businesses and areas you want more work from.",
      "Reach out and keep every conversation in one place.",
      "Get nudged to follow up so no opportunity slips away.",
    ],
    why: "Spend less time chasing leads and more time doing the work.",
  },
];

export default function Stories() {
  return (
    <section className="relative z-10 mx-auto max-w-content px-6 py-10 sm:py-16">
      <div className="text-center">
        <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent2">
          How businesses use Lylu
        </div>
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Three ways to grow. One tool.
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-muted">
          Whether you&apos;re winning clients for others or growing your own
          business, the flow is the same: find, track, follow up, win.
        </p>
      </div>

      <div className="-mx-6 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 sm:mx-0 sm:mt-10 sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0">
        {stories.map((s) => (
          <article
            key={s.headline}
            className="flex min-w-[82%] snap-start flex-col rounded-2xl border border-border bg-panel/60 p-6 sm:min-w-0"
          >
            <div className="text-[11px] uppercase tracking-wider text-accent2">
              {s.tag}
            </div>
            <h3 className="mt-3 text-lg font-semibold text-white">
              {s.headline}
            </h3>
            <ol className="mt-4 space-y-2.5">
              {s.steps.map((step, i) => (
                <li key={i} className="flex gap-3 text-sm text-muted">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-[10px] font-bold text-accent2">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
            <p className="mt-5 border-t border-border pt-4 text-xs text-muted italic">
              {s.why}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
