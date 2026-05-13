import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({
  variable: "--font-serif",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const sans = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const SITE_URL = "https://ai-love-tarot.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Velvet Tarot — AI Love Tarot Reading, Free & Instant",
  description:
    "Ask the cards anything about your love life. A free, intuitive AI tarot reading drawn in seconds — past, present, future of your heart.",
  keywords: [
    "ai tarot",
    "love tarot",
    "free tarot reading",
    "online tarot",
    "love reading",
    "soulmate tarot",
    "relationship tarot",
    "three card reading",
  ],
  openGraph: {
    title: "Velvet Tarot — AI Love Tarot Reading",
    description:
      "Free AI love tarot. Ask anything about your heart — get a poetic, intuitive reading in seconds.",
    type: "website",
    url: SITE_URL,
    siteName: "Velvet Tarot",
  },
  twitter: {
    card: "summary_large_image",
    title: "Velvet Tarot — AI Love Tarot Reading",
    description:
      "Free AI love tarot. Ask anything about your heart — get a poetic reading in seconds.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${serif.variable} ${sans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-night text-parchment">
        {children}
      </body>
    </html>
  );
}
