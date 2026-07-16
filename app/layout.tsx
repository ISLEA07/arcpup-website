import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ArcPup | The Loyalest Dog on the Chain",
  description:
    "ArcPup ($ARCPUP) — a community-driven meme coin. No promises, just vibes and a very good boy.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-pup-bg bg-pup-gradient min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
