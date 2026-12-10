export default function PricingPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-semibold tracking-tight mb-4">Pricing</h1>
      <p className="text-muted mb-10 max-w-2xl">Package Total = Course Fee + Selected Xora Monthly Subscription. Prices are admin-configurable.</p>
      <div className="grid md:grid-cols-3 gap-6">
        {["Market Analysis Only","Binance Integration + Manual","Automated Trading"].map((name) => (
          <div key={name} className="border border-border rounded-2xl p-6 bg-card/40">
            <h2 className="text-xl font-medium mb-4">{name}</h2>
            <div className="text-sm space-y-2 mb-6">
              <div className="flex justify-between"><span className="text-muted">Course Fee</span><span>₹4,999</span></div>
              <div className="flex justify-between"><span className="text-muted">Xora (1 month)</span><span>Configurable</span></div>
            </div>
            <button className="w-full py-2.5 rounded-full border border-cyan text-cyan text-sm">Select Package</button>
          </div>
        ))}
      </div>
    </div>
  );
}
