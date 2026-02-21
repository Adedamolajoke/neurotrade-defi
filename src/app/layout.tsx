import type { Metadata } from "next";
import { Oranienbaum, Space_Mono, Syne, DM_Sans } from "next/font/google";
import "./globals.css";

// Distinctive font pairing - Editorial serif for headlines, monospace for tech feel
const oranienbaum = Oranienbaum({
  weight: "400",
  subsets: ["latin", "cyrillic"],
  variable: "--font-display",
  display: "swap",
});

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-accent",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NeuroTrade — AI-Powered DeFi Trading",
  description: "Harness the power of advanced machine learning algorithms to automate your DeFi trading strategies. 24/7 intelligence for maximum returns.",
  keywords: ["DeFi", "AI Trading", "Cryptocurrency", "Automated Trading", "Web3"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${oranienbaum.variable} ${spaceMono.variable} ${syne.variable} ${dmSans.variable} antialiased bg-[#050505] text-white overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  );
}
