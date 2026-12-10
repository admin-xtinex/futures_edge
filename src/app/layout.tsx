import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "XORA FUTURES EDGE | XTINEX",
  description: "Learn the Essentials. Understand the Market. Trade Smarter with Xora.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-[#02030A] text-[#EEF1F7]">
        <header className="border-b border-white/10 sticky top-0 z-50 bg-[#02030A]">
          <nav className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
            <Link href="/" className="font-semibold"><span className="text-[#3ECBFF]">XORA</span> FUTURES EDGE</Link>
            <div className="flex items-center gap-6 text-sm">
              <Link href="/curriculum" className="hover:text-[#F5C518]">Curriculum</Link>
              <Link href="/pricing" className="hover:text-[#F5C518]">Pricing</Link>
              <Link href="/about" className="hover:text-[#F5C518]">About</Link>
              <Link href="/login" className="hover:text-[#3ECBFF]">Login</Link>
              <Link href="/register" className="px-4 py-1.5 rounded-full bg-[#3ECBFF] text-[#02030A] text-sm font-medium">Get Started</Link>
            </div>
          </nav>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-white/10 py-8 text-center text-sm text-[#B4BCCB]">XTINEX · XORA FUTURES EDGE</footer>
      </body>
    </html>
  );
}
