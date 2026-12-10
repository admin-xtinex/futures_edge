export default function CurriculumPage() {
  const modules = [
    { num: "01", title: "Cryptocurrency and Binance Fundamentals", hours: "1.5" },
    { num: "02", title: "Binance Futures Fundamentals", hours: "2" },
    { num: "03", title: "Simplified Scalping Fundamentals", hours: "1.5" },
    { num: "04", title: "Xora Platform Training", hours: "3" },
    { num: "05", title: "Practical Training and Assessment", hours: "2" },
  ];
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-semibold mb-4">Course Curriculum</h1>
      <p className="text-muted mb-10">5 modules · approximately 10 hours</p>
      <div className="space-y-4">
        {modules.map((m) => (
          <div key={m.num} className="flex items-center justify-between p-5 border border-border rounded-xl bg-card">
            <div className="flex items-center gap-4"><span className="text-cyan font-mono text-sm">{m.num}</span><span className="font-medium">{m.title}</span></div>
            <span className="text-sm text-muted">{m.hours} hours</span>
          </div>
        ))}
      </div>
    </div>
  );
}
