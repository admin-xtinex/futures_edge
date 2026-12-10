import Link from "next/link";
import Image from "next/image";

export default function StudentDashboard() {
  return (
    <div className="flex min-h-screen bg-background">
      <aside className="w-64 border-r border-border bg-[#08090E] p-6 hidden md:block">
        <div className="flex items-center gap-2 mb-6">
          <Image src="/brand/xora-symbol.png" alt="XORA" width={32} height={32} />
          <span className="font-semibold text-sm">XORA FUTURES EDGE</span>
        </div>
        <div className="mb-6 px-3 py-2 rounded-lg bg-yellow/10 text-yellow text-xs">
          Test Student Portal · Demo Mode
        </div>
        <nav className="space-y-1 text-sm">
          {[
            { href: "/student/dashboard", label: "Dashboard", active: true },
            { href: "/student/learn", label: "Continue Learning" },
            { href: "/student/progress", label: "My Progress" },
            { href: "/student/quizzes", label: "Quizzes" },
            { href: "/student/certificates", label: "Certificates" },
            { href: "/student/subscription", label: "Xora Subscription" },
          ].map((item) => (
            <Link key={item.href} href={item.href} className={`block px-3 py-2 rounded-lg ${item.active ? "bg-cyan/10 text-cyan" : "text-muted hover:text-foreground"}`}>
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
      <main className="flex-1 p-6 md:p-10">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold tracking-tight">Welcome back, Student</h1>
          <p className="text-muted text-sm mt-1">You’re 42% through the program. Xora access is active.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <div className="md:col-span-2 border border-border rounded-2xl p-6 bg-card/50">
            <div className="text-xs text-cyan font-medium mb-2">CURRENT MODULE</div>
            <h2 className="text-xl font-medium mb-1">Module 3 — Simplified Scalping Fundamentals</h2>
            <p className="text-muted text-sm mb-4">Next: Entry, Exit and Invalidation</p>
            <div className="h-2 bg-border rounded-full overflow-hidden mb-2">
              <div className="h-full bg-gradient-to-r from-cyan to-violet w-[42%]" />
            </div>
            <div className="flex justify-between text-xs text-muted mb-4">
              <span>42% complete</span>
              <span>4.2 / 10 hours</span>
            </div>
            <Link href="/student/learn" className="inline-block px-5 py-2.5 rounded-full bg-cyan text-background text-sm font-medium">Continue Learning →</Link>
          </div>
          <div className="border border-border rounded-2xl p-6 bg-card/50">
            <div className="text-xs text-muted mb-3">XORA SUBSCRIPTION</div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-muted">Tier</span><span>Binance Integration</span></div>
              <div className="flex justify-between"><span className="text-muted">Status</span><span className="text-cyan">Active</span></div>
              <div className="flex justify-between"><span className="text-muted">Expires</span><span>09 Jan 2027</span></div>
            </div>
            <p className="text-xs text-muted mt-4">Course access remains after expiry.</p>
          </div>
        </div>
      </main>
    </div>
  );
}
