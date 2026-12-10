"use client";

import { useState } from "react";
import Link from "next/link";
import { curriculum } from "@/lib/curriculum";

export default function CurriculumPage() {
  const [open, setOpen] = useState<string | null>("m1");

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-semibold mb-2">Course Curriculum</h1>
      <p className="text-[#B4BCCB] mb-8">5 modules · 29 lessons · ~10 hours</p>
      <div className="space-y-3">
        {curriculum.map((mod) => (
          <div key={mod.id} className="border border-white/10 rounded-xl overflow-hidden bg-[#0A0E1E]">
            <button onClick={() => setOpen(open === mod.id ? null : mod.id)} className="w-full flex items-center justify-between p-4 text-left">
              <div className="flex items-center gap-3">
                <span className="text-[#3ECBFF] font-mono text-sm">{mod.num}</span>
                <span className="font-medium">{mod.title}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-[#B4BCCB]">
                <span>{mod.lessons.length} lessons</span>
                <span>{mod.hours}h</span>
                <span>{open === mod.id ? "\u2212" : "+"}</span>
              </div>
            </button>
            {open === mod.id && (
              <div className="border-t border-white/10">
                {mod.lessons.map((lesson, i) => (
                  <Link key={lesson.id} href={`/student/learn?module=${mod.id}&lesson=${lesson.id}`} className="flex items-center justify-between px-4 py-3 hover:bg-white/5 border-b border-white/5 last:border-0">
                    <div className="flex items-center gap-3">
                      <span className="text-[#B4BCCB] text-xs w-6">{i + 1}</span>
                      <span className="text-sm">{lesson.title}</span>
                    </div>
                    <span className="text-xs text-[#B4BCCB]">{lesson.duration}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
