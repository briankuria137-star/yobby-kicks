import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://yobby-kicks.vercel.app"),
  title: "Yobby Kicks | Second-hand Shoes in Mwihoko, Kenya",
  description:
    "Shop second-hand shoes for men, women and kids at Yobby Kicks in Mwihoko, Kenya. Browse available pairs and order via WhatsApp.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Yobby Kicks | Second-hand Shoes in Mwihoko, Kenya",
    description:
      "Shop second-hand shoes for men, women and kids at Yobby Kicks in Mwihoko, Kenya. Browse available pairs and order via WhatsApp.",
    url: "https://yobby-kicks.vercel.app/",
    siteName: "Yobby Kicks",
    type: "website",
    locale: "en_KE"
  },
  verification: { google: "6t1qdpvNlv88tc9Gyv-W1HplRuWujNyr1mhImhh0VZE" },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased bg-cream text-ink">{children}</body>
    </html>
  );
}
