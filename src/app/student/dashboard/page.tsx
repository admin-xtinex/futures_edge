"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const [name, setName] = useState("Student");
  useEffect(() => {
    const u = localStorage.getItem("user");
    if (u) setName(JSON.parse(u).name);
  }, []);
  return (
    <div className="flex min-h-screen">
      <aside className="w-52 border-r border-white/10 p-5 hidden md:block">
        <div className="text-sm font-semibold mb-6">XORA FUTURES EDGE</div>
        <nav className="space-y-1 text-sm">
          <Link href="/student/dashboard" className="block px-3 py-2 rounded bg-[#3ECBFF]/10 text-[#3ECBFF]">Dashboard</Link>
          <Link href="/student/learn" className="block px-3 py-2 rounded hover:bg-white/5">Learn</Link>
          <Link href="/student/progress" className="block px-3 py-2 rounded hover:bg-white/5">Progress</Link>
          <Link href="/student/quizzes" className="block px-3 py-2 rounded hover:bg-white/5">Quizzes</Link>
          <Link href="/student/certificates" className="block px-3 py-2 rounded hover:bg-white/5">Certificates</Link>
        </nav>
      </aside>
      <main className="flex-1 p-6 md:p-10">
        <h1 className="text-2xl font-semibold">Welcome, {name}</h1>
        <p className="text-[#B4BCCB] text-sm mt-1">42% complete</p>
        <div className="mt-8 grid md:grid-cols-2 gap-4">
          <div className="p-5 border border-white/10 rounded-xl bg-[#0A0E1E]">
            <div className="text-xs text-[#3ECBFF] mb-2">CURRENT MODULE</div>
            <div className="font-medium mb-3">Module 3 — Simplified Scalping</div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden"><div className="h-full bg-[#3ECBFF] w-[42%]" /></div>
            <Link href="/student/learn" className="inline-block mt-4 px-4 py-2 rounded-full bg-[#3ECBFF] text-[#02030A] text-sm">Continue</Link>
          </div>
          <div className="p-5 border border-white/10 rounded-xl bg-[#0A0E1E]">
            <div className="text-xs text-[#B4BCCB] mb-2">SUBSCRIPTION</div>
            <div className="text-sm">Status: <span className="text-[#3ECBFF]">Active</span></div>
            <div className="text-sm mt-1">Expires: 09 Jan 2027</div>
          </div>
        </div>
      </main>
    </div>
  );
}
