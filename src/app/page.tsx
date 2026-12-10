import Link from "next/link";

export default function Home() {
  return (
    <div className="relative">
      <section className="relative overflow-hidden pt-24 pb-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan/5 via-background to-background" />
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan/30 bg-cyan/5 text-cyan text-xs font-medium mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-pulse" />
              XTINEX · XORA FUTURES EDGE
            </div>
            <h1 className="text-5xl md:text-7xl font-semibold tracking-tight leading-[1.05]">
              Trading, <span className="text-cyan">Simplified.</span>
            </h1>
            <p className="mt-6 text-xl text-muted max-w-2xl leading-relaxed">
              Learn the essentials of cryptocurrency Futures trading and discover how AI-assisted market analysis can simplify your trading workflow.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link href="/curriculum" className="px-8 py-3.5 rounded-full bg-cyan text-background font-medium text-center hover:bg-cyan/90">Explore Courses</Link>
              <Link href="/pricing" className="px-8 py-3.5 rounded-full border border-border text-foreground font-medium text-center hover:border-cyan/50">View Learning Program</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
