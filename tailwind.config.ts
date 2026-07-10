import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      maxWidth: {
        // Shared structural content width for the whole marketing site.
        // Wider than max-w-6xl (1152px) so wide screens feel fuller; prose
        // blocks stay capped separately (max-w-2xl/3xl) for readability.
        content: "84rem", // 1344px
      },
      colors: {
        bg: "#0A0A0F",
        panel: "#11111A",
        border: "#1F1F2E",
        accent: "#8B5CF6",
        accent2: "#A78BFA",
        muted: "#9CA3AF",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "grid-fade":
          "radial-gradient(circle at 50% 0%, rgba(139,92,246,0.15), transparent 60%)",
      },
    },
  },
  plugins: [],
} satisfies Config;
