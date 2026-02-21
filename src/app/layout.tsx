import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NeuroTrade - AI-Powered DeFi Trading",
  description: "Harness the power of advanced machine learning algorithms to automate your DeFi trading strategies. 24/7 intelligence for maximum returns.",
  keywords: ["DeFi", "AI Trading", "Cryptocurrency", "Automated Trading", "Web3"],
  openGraph: {
    title: "NeuroTrade - AI-Powered DeFi Trading",
    description: "Let AI trade for you 24/7. Advanced machine learning algorithms for maximum DeFi returns.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0a0a0a] text-white`}
      >
        {children}
      </body>
    </html>
  );
}
