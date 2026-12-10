export default function ContactPage() {
  return (
    <div className="max-w-xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-semibold tracking-tight mb-6">Contact</h1>
      <form className="space-y-4">
        <input className="w-full bg-card border border-border rounded-lg px-4 py-2.5 text-sm" placeholder="Name" />
        <input type="email" className="w-full bg-card border border-border rounded-lg px-4 py-2.5 text-sm" placeholder="Email" />
        <textarea rows={4} className="w-full bg-card border border-border rounded-lg px-4 py-2.5 text-sm" placeholder="Message" />
        <button className="px-6 py-2.5 rounded-full bg-cyan text-background text-sm font-medium">Send</button>
      </form>
    </div>
  );
}
