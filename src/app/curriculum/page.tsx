export default function CurriculumPage() {
  const modules = [
    { num: "01", title: "Cryptocurrency and Binance Fundamentals", hours: "1.5" },
    { num: "02", title: "Binance Futures Fundamentals", hours: "2" },
    { num: "03", title: "Simplified Scalping Fundamentals", hours: "1.5" },
    { num: "04", title: "Xora Platform Training", hours: "3" },
    { num: "05", title: "Practical Training and Assessment", hours: "2" },
  ];
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-semibold mb-2">Course Curriculum</h1>
      <p className="text-[#B4BCCB] mb-8">5 modules · ~10 hours</p>
      <div className="space-y-3">
        {modules.map((m) => (
          <div key={m.num} className="flex justify-between items-center p-4 border border-white/10 rounded-xl bg-[#0A0E1E]">
            <div className="flex items-center gap-3"><span className="text-[#3ECBFF] text-sm font-mono">{m.num}</span><span>{m.title}</span></div>
            <span className="text-sm text-[#B4BCCB]">{m.hours}h</span>
          </div>
        ))}
      </div>
    </div>
  );
}
