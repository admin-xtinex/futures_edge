export default function FAQPage() {
  const faqs = [
    { q: "What is Xora?", a: "Xora is XTINEX's AI-assisted trading platform. It does not guarantee profits." },
    { q: "How does subscription work?", a: "After payment, course access is granted and the selected Xora subscription is activated for 30 days." },
    { q: "What happens when subscription expires?", a: "You keep course access. Renewal is a separate opt-in." },
  ];
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-semibold tracking-tight mb-10">FAQ</h1>
      <div className="space-y-6">
        {faqs.map((faq, i) => (
          <div key={i} className="border-b border-border pb-6">
            <h2 className="font-medium mb-2">{faq.q}</h2>
            <p className="text-muted text-sm">{faq.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
