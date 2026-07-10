// Single source of truth for pricing plans — used by the pricing grid and the
// /get-started/[plan] bridge page so plan copy never drifts between them.

export type PlanKey = "free" | "starter" | "launch" | "pro";

export type Plan = {
  key: PlanKey;
  name: string;
  price: string;
  leads: string;
  perLead: string;
  cta: string;
  featured: boolean;
};

export const PLANS: Plan[] = [
  { key: "free",    name: "Free trial", price: "Pending", leads: "",             perLead: "",              cta: "Get started", featured: false },
  { key: "starter", name: "Solo",       price: "$35",  leads: "350 leads / mo",  perLead: "$0.10 / lead",  cta: "Get Solo",    featured: false },
  { key: "launch",  name: "Team",       price: "$97",  leads: "1,000 leads / mo", perLead: "$0.097 / lead", cta: "Get Team",    featured: true  },
  { key: "pro",     name: "Agency",     price: "$247", leads: "2,500 leads / mo", perLead: "$0.099 / lead", cta: "Get Agency",  featured: false },
];

export const getPlan = (key: string): Plan | undefined =>
  PLANS.find((p) => p.key === key);
