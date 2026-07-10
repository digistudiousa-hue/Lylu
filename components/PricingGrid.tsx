import PricingButton from "./PricingButton";
import { PLANS } from "@/lib/plans";

export default function PricingGrid() {
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
      {PLANS.map((p) => (
        <div
          key={p.name}
          className={`relative rounded-2xl border p-6 ${
            p.featured
              ? "border-accent bg-gradient-to-b from-accent/10 to-transparent glow"
              : "border-border bg-panel/60"
          }`}
        >
          {p.featured && (
            <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 rounded-full bg-accent px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
              Most popular
            </div>
          )}
          <div className="text-sm text-muted">{p.name}</div>
          <div className="mt-3 flex items-baseline gap-1">
            <span className="text-4xl font-bold text-white">{p.price}</span>
            {p.key !== "free" && <span className="text-sm text-muted">/mo</span>}
          </div>
          <div className="mt-1 text-sm text-accent2">{p.leads}</div>
          <div className="text-xs text-muted">{p.perLead}</div>
          <ul className="mt-5 space-y-2 text-sm text-muted">
            <li>✓ Find leads on any business</li>
            <li>✓ Track every lead in one place</li>
            <li>✓ Follow up in-app or export</li>
            <li>✓ Cancel anytime</li>
          </ul>
          <PricingButton plan={p.key} label={p.cta} featured={p.featured} />
        </div>
      ))}
    </div>
  );
}
