"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { Suspense, useState } from "react";
import Link from "next/link";
import { getLesson, getNextLesson } from "@/lib/curriculum";

function Player() {
  const params = useSearchParams();
  const router = useRouter();
  const moduleId = params.get("module") || "m1";
  const lessonId = params.get("lesson") || "m1-l1";
  const [notes, setNotes] = useState("");
  const [completed, setCompleted] = useState(false);

  const data = getLesson(moduleId, lessonId);
  if (!data) return <div className="p-10">Lesson not found</div>;

  const { module: mod, ...lesson } = data;
  const next = getNextLesson(moduleId, lessonId);

  const markComplete = () => {
    const done = JSON.parse(localStorage.getItem("completedLessons") || "[]");
    if (!done.includes(lessonId)) done.push(lessonId);
    localStorage.setItem("completedLessons", JSON.stringify(done));
    setCompleted(true);
  };

  const goNext = () => {
    if (next) router.push(`/student/learn?module=${next.moduleId}&lesson=${next.lessonId}`);
  };

  return (
    <div className="flex h-[calc(100vh-56px)]">
      <aside className="w-64 border-r border-white/10 overflow-y-auto hidden md:block bg-[#08090E]">
        <div className="p-4 text-xs text-[#B4BCCB] border-b border-white/10">{mod.title}</div>
        {mod.lessons.map((l, i) => (
          <Link key={l.id} href={`/student/learn?module=${mod.id}&lesson=${l.id}`} className={`block px-4 py-2.5 text-sm border-b border-white/5 ${l.id === lessonId ? "bg-[#3ECBFF]/10 text-[#3ECBFF]" : "hover:bg-white/5"}`}>
            <span className="text-[#B4BCCB] mr-2">{i + 1}.</span>{l.title}
          </Link>
        ))}
      </aside>
      <div className="flex-1 flex flex-col">
        <div className="flex-1 overflow-y-auto p-8 md:p-12">
          <div className="max-w-2xl mx-auto">
            <div className="text-xs text-[#3ECBFF] mb-2">{mod.title}</div>
            <h1 className="text-2xl font-semibold mb-2">{lesson.title}</h1>
            <div className="text-sm text-[#B4BCCB] mb-6">{lesson.duration}</div>
            <div className="aspect-video bg-[#0A0E1E] border border-white/10 rounded-xl flex items-center justify-center mb-8">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-[#3ECBFF] flex items-center justify-center mx-auto mb-3">
                  <span className="text-[#02030A] text-2xl ml-1">&#9654;</span>
                </div>
                <div className="text-sm text-[#B4BCCB]">Video lesson</div>
              </div>
            </div>
            <h2 className="text-lg font-medium mb-3">Learning Objective</h2>
            <p className="text-[#B4BCCB] mb-6">{lesson.objective}</p>
            <h2 className="text-lg font-medium mb-3">Key Points</h2>
            <ul className="text-[#B4BCCB] space-y-2 mb-6 list-disc list-inside">
              <li>Understand the core concept before applying it</li>
              <li>Risk management is more important than entry timing</li>
              <li>Practice in simulation before using real capital</li>
              <li>Every trade needs a predefined invalidation level</li>
            </ul>
            <h2 className="text-lg font-medium mb-3">Summary</h2>
            <p className="text-[#B4BCCB]">This lesson covers {lesson.title.toLowerCase()}. Review the objective and take notes. Mark complete when ready.</p>
          </div>
        </div>
        <div className="h-14 flex items-center justify-between px-6 border-t border-white/10 bg-[#08090E]">
          <button onClick={markComplete} className={`text-sm ${completed ? "text-[#3ECBFF]" : "text-[#B4BCCB]"}`}>{completed ? "Completed" : "Mark Complete"}</button>
          {next && <button onClick={goNext} className="px-4 py-1.5 rounded-full bg-[#3ECBFF] text-[#02030A] text-sm font-medium">Next Lesson</button>}
        </div>
      </div>
      <aside className="w-72 border-l border-white/10 p-5 overflow-y-auto hidden lg:block bg-[#08090E]">
        <div className="text-xs text-[#3ECBFF] mb-1">NOTES</div>
        <textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Add your notes here..." className="w-full h-32 bg-[#0A0E1E] border border-white/10 rounded-lg p-3 text-sm" />
      </aside>
    </div>
  );
}

export default function LearnPage() {
  return (
    <Suspense fallback={<div className="p-10">Loading lesson...</div>}>
      <Player />
    </Suspense>
  );
}
