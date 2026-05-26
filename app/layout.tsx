import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WayfarerAlbums — Crowdsourced Travel Albums for Tourists",
  description: "Every traveler captures a different moment. Combine your group's photos into one cinematic trip album.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
