import Link from "next/link";

export default function PricingPage() {
  const tiers = [
    { name: "Market Analysis Only", desc: "Educational course + Xora Market Analysis" },
    { name: "Binance Integration", desc: "Course + Binance connection + manual trade handling" },
    { name: "Automated Trading", desc: "Course + full automated trading mode" },
  ];
  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-semibold mb-4">Pricing</h1>
      <p className="text-muted mb-10">Course fee is fixed. Xora subscription is configurable.</p>
      <div className="grid md:grid-cols-3 gap-6">
        {tiers.map((t) => (
          <div key={t.name} className="p-6 border border-border rounded-2xl bg-card">
            <h2 className="font-medium text-lg mb-2">{t.name}</h2>
            <p className="text-sm text-muted mb-6">{t.desc}</p>
            <div className="text-sm mb-4">Course: ₹4,999</div>
            <Link href="/register" className="block text-center py-2.5 rounded-full bg-cyan text-background text-sm font-medium">Get Started</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
