// Differentiation table — Lylu vs. the two alternatives most people weigh:
// big sales databases, or doing it by hand. Plain language, no insider names.
// The "time to a usable list" row is the knockout punch.

const rows: {
  label: string;
  lylu: string;
  database: string;
  manual: string;
  highlight?: boolean;
}[] = [
  { label: "Cost per lead", lylu: "$0.10", database: "$0.30 to $1.00+", manual: "Hours of your time" },
  { label: "To get started", lylu: "Free, 50 leads, no card", database: "Paid plans plus sales calls", manual: "Copy-paste from Google" },
  { label: "Who it's for", lylu: "Any business", database: "Enterprise sales teams", manual: "Whoever has the time" },
  { label: "Track & follow up", lylu: "Built in", database: "Data only", manual: "Spreadsheets everywhere" },
  { label: "Time to a usable list", lylu: "~2 min", database: "Hours", manual: "Days", highlight: true },
  { label: "Commitment", lylu: "Cancel anytime", database: "Annual contracts", manual: "None" },
];

export default function Comparison() {
  return (
    <section className="reveal relative z-10 mx-auto max-w-content px-6 py-10 sm:py-16">
      <div className="text-center">
        <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent2">
          Why people switch
        </div>
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Everything in one place, for a fraction of the cost.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted">
          The big databases are built for enterprise sales teams. Doing it by
          hand eats your week. Lylu gives you the whole workflow in minutes.
        </p>
      </div>

      <div className="mx-auto mt-10 max-w-5xl overflow-hidden rounded-2xl border border-border bg-panel/60">
        <div className="grid grid-cols-4 border-b border-border px-4 py-3 text-xs uppercase tracking-wider text-muted">
          <div />
          <div className="text-center font-semibold text-white">Lylu</div>
          <div className="text-center">Big databases</div>
          <div className="text-center">By hand</div>
        </div>
        {rows.map((r) => (
          <div
            key={r.label}
            className={`grid grid-cols-4 border-t border-border px-4 py-4 text-sm ${
              r.highlight ? "bg-accent/10" : ""
            }`}
          >
            <div className="text-muted">{r.label}</div>
            <div
              className={`text-center font-semibold ${
                r.highlight ? "text-accent2" : "text-white"
              }`}
            >
              {r.lylu}
            </div>
            <div className="text-center text-muted">{r.database}</div>
            <div className="text-center text-muted">{r.manual}</div>
          </div>
        ))}
      </div>
      <p className="mt-3 text-center text-[10px] text-muted">
        Ranges reflect typical market pricing; actual costs vary.
      </p>
    </section>
  );
}
