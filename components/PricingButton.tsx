"use client";

import { useRouter } from "next/navigation";
import { SIGNUP_URL } from "@/lib/site";

type Props = {
  plan: "starter" | "launch" | "pro" | "free";
  label: string;
  featured?: boolean;
};

// Picking a plan no longer jumps straight to Stripe. Paid plans route to the
// /get-started/[plan] bridge page (confirm + reassure, then checkout there);
// the free plan goes straight to signup since there's nothing to purchase.
export default function PricingButton({ plan, label, featured }: Props) {
  const router = useRouter();

  function go() {
    if (plan === "free") {
      window.location.href = SIGNUP_URL;
      return;
    }
    router.push(`/get-started/${plan}`);
  }

  return (
    <button
      onClick={go}
      className={`mt-6 w-full rounded-lg py-2.5 text-sm font-semibold transition ${
        featured
          ? "bg-accent text-white hover:bg-accent2"
          : "border border-border bg-panel text-white hover:border-accent"
      }`}
    >
      {label}
    </button>
  );
}
