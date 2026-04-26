import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Landing Page Critic — Audit Your Homepage Copy in Seconds",
  description: "Score your landing page copy for clarity, trust, positioning, and CTA strength. Get specific rewrite suggestions.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
