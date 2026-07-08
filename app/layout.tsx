import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.lylu.ai"),
  title: "Find, track, and follow up on leads | Lylu",
  description:
    "Lylu helps you find businesses to reach out to, keep every lead organized, and follow up until they become customers. Start free with 50 leads, no card.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Find, track, and follow up on leads | Lylu",
    description:
      "Lylu helps you find businesses to reach out to, keep every lead organized, and follow up until they become customers. Start free with 50 leads, no card.",
    url: "https://www.lylu.ai",
    siteName: "Lylu",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Find, track, and follow up on leads | Lylu",
    description:
      "Find, track, and follow up on leads, all in one place. Start free with 50 leads, no card.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
