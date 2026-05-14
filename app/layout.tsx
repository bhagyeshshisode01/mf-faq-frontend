import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mutual Fund FAQ — Groww",
  description:
    "Facts-only FAQ assistant for mutual fund schemes. Get answers about expense ratios, exit loads, ELSS lock-ins, and more — with citations to official sources.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased text-ink bg-white">{children}</body>
    </html>
  );
}
