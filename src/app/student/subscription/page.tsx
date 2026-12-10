export default function SubscriptionPage() {
  return (
    <div className="max-w-2xl mx-auto p-6 md:p-10">
      <h1 className="text-2xl font-semibold mb-6">Xora Subscription</h1>
      <div className="border border-border rounded-2xl p-6 space-y-3">
        <div className="flex justify-between"><span className="text-muted">Status</span><span className="text-cyan">Active</span></div>
        <div className="flex justify-between"><span className="text-muted">Expires</span><span>09 Jan 2027</span></div>
        <p className="text-sm text-muted pt-4">Course access remains after expiry. Renewal is separate.</p>
      </div>
    </div>
  );
}
