import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DocForge — PDF & Text Toolkit",
  description:
    "Fast, local-first PDF toolkit: merge, split, search, text-to-PDF, convert — with a Gemini UI Copilot.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
