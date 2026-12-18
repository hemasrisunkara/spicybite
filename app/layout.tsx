import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = { title: "NextBites | Good food, made simple", description: "Find delicious, easy recipes for every day with NextBites." };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><header><Link className="brand" href="/">🥑 NextBites</Link><span>Little bites of inspiration</span></header>{children}<footer>Made with care · NextBites</footer></body></html>;
}
