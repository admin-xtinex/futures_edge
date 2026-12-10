"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function StudentDashboard() {
  const [user, setUser] = useState<any>(null);
  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) setUser(JSON.parse(stored));
  }, []);
  return (
    <div className="flex min-h-screen">
      <aside className="w-56 border-r border-border p-6 hidden md:block">
        <div className="font-semibold text-sm mb-6">XORA FUTURES EDGE</div>
        <nav className="space-y-1 text-sm">
          <Link href="/student/dashboard" className="block px-3 py-2 rounded-lg bg-cyan/10 text-cyan">Dashboard</Link>
          <Link href="/student/learn" className="block px-3 py-2 rounded-lg text-muted hover:text-foreground">Continue Learning</Link>
          <Link href="/student/progress" className="block px-3 py-2 rounded-lg text-muted hover:text-foreground">My Progress</Link>
          <Link href="/student/quizzes" className="block px-3 py-2 rounded-lg text-muted hover:text-foreground">Quizzes</Link>
          <Link href="/student/certificates" className="block px-3 py-2 rounded-lg text-muted hover:text-foreground">Certificates</Link>
          <Link href="/student/subscription" className="block px-3 py-2 rounded-lg text-muted hover:text-foreground">Subscription</Link>
        </nav>
      </aside>
      <main className="flex-1 p-6 md:p-10">
        <h1 className="text-2xl font-semibold">Welcome back{user ? `, ${user.name}` : ""}</h1>
        <p className="text-muted text-sm mt-1">42% complete · Xora access active</p>
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          <div className="md:col-span-2 border border-border rounded-2xl p-6 bg-card">
            <div className="text-xs text-cyan mb-2">CURRENT MODULE</div>
            <div className="font-medium mb-4">Module 3 — Simplified Scalping Fundamentals</div>
            <div className="h-2 bg-border rounded-full overflow-hidden mb-2"><div className="h-full bg-cyan w-[42%]" /></div>
            <div className="text-xs text-muted mb-4">42% · 4.2 / 10 hours</div>
            <Link href="/student/learn" className="inline-block px-5 py-2 rounded-full bg-cyan text-background text-sm">Continue Learning</Link>
          </div>
          <div className="border border-border rounded-2xl p-6 bg-card">
            <div className="text-xs text-muted mb-3">XORA SUBSCRIPTION</div>
            <div className="text-sm space-y-2"><div>Status: <span className="text-cyan">Active</span></div><div>Expires: 09 Jan 2027</div></div>
          </div>
        </div>
      </main>
    </div>
  );
}
