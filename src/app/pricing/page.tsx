import Link from "next/link";

export default function PricingPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-semibold mb-2">Pricing</h1>
      <p className="text-[#B4BCCB] mb-8">Course fee is fixed. Xora subscription is separate.</p>
      <div className="grid md:grid-cols-3 gap-4">
        {[{ name: "Market Analysis Only", desc: "Course + Xora analysis tools" }, { name: "Binance Integration", desc: "Course + Binance connection" }, { name: "Automated Trading", desc: "Course + automated mode" }].map((t) => (
          <div key={t.name} className="p-5 border border-white/10 rounded-xl bg-[#0A0E1E]">
            <div className="font-medium mb-1">{t.name}</div>
            <div className="text-sm text-[#B4BCCB] mb-4">{t.desc}</div>
            <div className="text-sm mb-4">Course: ₹4,999</div>
            <Link href="/register" className="block text-center py-2 rounded-full bg-[#3ECBFF] text-[#02030A] text-sm font-medium">Get Started</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
