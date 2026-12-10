"use client";

import Link from "next/link";

export default function Home() {
  return (
    <div>
      <section className="pt-24 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan/30 bg-cyan/5 text-cyan text-xs font-medium mb-6">XTINEX · XORA FUTURES EDGE</div>
          <h1 className="text-5xl md:text-6xl font-semibold tracking-tight">Trading, <span className="text-cyan">Simplified.</span></h1>
          <p className="mt-6 text-lg text-muted max-w-xl">Learn the essentials of cryptocurrency Futures trading and discover how AI-assisted market analysis can simplify your trading workflow.</p>
          <div className="mt-8 flex gap-4">
            <Link href="/curriculum" className="px-6 py-3 rounded-full bg-cyan text-background font-medium">Explore Courses</Link>
            <Link href="/pricing" className="px-6 py-3 rounded-full border border-border">View Pricing</Link>
          </div>
        </div>
      </section>
      <section className="py-16 px-6 border-t border-border">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-semibold mb-8">How it works</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-5 rounded-xl border border-border bg-card"><div className="text-cyan text-sm mb-2">01</div><div className="font-medium">Learn the Essentials</div></div>
            <div className="p-5 rounded-xl border border-border bg-card"><div className="text-cyan text-sm mb-2">02</div><div className="font-medium">Understand the Market</div></div>
            <div className="p-5 rounded-xl border border-border bg-card"><div className="text-cyan text-sm mb-2">03</div><div className="font-medium">Use Xora Smarter</div></div>
          </div>
        </div>
      </section>
    </div>
  );
}
