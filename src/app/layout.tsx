import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "XORA FUTURES EDGE | XTINEX",
  description: "Learn the Essentials. Understand the Market. Trade Smarter with Xora.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <header className="border-b border-border/50 sticky top-0 z-50 bg-background/80 backdrop-blur-md">
          <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
              <span className="text-cyan">XORA</span>
              <span className="text-muted text-sm">FUTURES EDGE</span>
            </Link>
            <div className="hidden md:flex items-center gap-8 text-sm">
              <Link href="/curriculum" className="hover:text-yellow transition-colors">Curriculum</Link>
              <Link href="/pricing" className="hover:text-yellow transition-colors">Pricing</Link>
              <Link href="/about" className="hover:text-yellow transition-colors">About</Link>
              <Link href="/faq" className="hover:text-yellow transition-colors">FAQ</Link>
              <Link href="/contact" className="hover:text-yellow transition-colors">Contact</Link>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/login" className="text-sm hover:text-yellow transition-colors">Login</Link>
              <Link href="/register" className="text-sm px-4 py-2 rounded-full bg-cyan text-background font-medium hover:bg-cyan/90 transition-colors">
                Get Started
              </Link>
            </div>
          </nav>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-border/50 mt-auto">
          <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row justify-between gap-8 text-sm text-muted">
            <div>
              <div className="font-semibold text-foreground mb-2">XTINEX</div>
              <p>XORA FUTURES EDGE</p>
              <p className="mt-2 text-xs">Educational platform. Trading involves substantial risk.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
