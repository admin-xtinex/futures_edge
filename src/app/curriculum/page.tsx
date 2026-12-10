export default function CurriculumPage() {
  const modules = [
    { id: 1, title: "Cryptocurrency and Binance Fundamentals", duration: "1.5 hours" },
    { id: 2, title: "Binance Futures Fundamentals", duration: "2 hours" },
    { id: 3, title: "Simplified Scalping Fundamentals", duration: "1.5 hours" },
    { id: 4, title: "Xora Platform Training", duration: "3 hours" },
    { id: 5, title: "Practical Training and Assessment", duration: "2 hours" },
  ];
  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-semibold tracking-tight mb-8">Course Curriculum</h1>
      <div className="space-y-4">
        {modules.map((m) => (
          <div key={m.id} className="flex items-center justify-between p-5 border border-border rounded-xl bg-card/30">
            <div className="flex items-center gap-4">
              <span className="font-mono text-cyan">{String(m.id).padStart(2,"0")}</span>
              <span className="font-medium">{m.title}</span>
            </div>
            <span className="text-muted text-sm">{m.duration}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
