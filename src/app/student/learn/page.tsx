"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { Suspense, useState } from "react";
import Link from "next/link";
import { curriculum, getLesson, getNextLesson } from "@/lib/curriculum";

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
      <aside className="w-64 border-r border-white/10 overflow-y-auto hidden md:block">
        <div className="p-4 text-xs text-[#B4BCCB]">{mod.title}</div>
        {mod.lessons.map((l, i) => (
          <Link key={l.id} href={`/student/learn?module=${mod.id}&lesson=${l.id}`} className={`block px-4 py-2.5 text-sm border-b border-white/5 ${l.id === lessonId ? "bg-[#3ECBFF]/10 text-[#3ECBFF]" : "hover:bg-white/5"}`}>
            <span className="text-[#B4BCCB] mr-2">{i + 1}.</span>{l.title}
          </Link>
        ))}
      </aside>
      <div className="flex-1 flex flex-col">
        <div className="flex-1 flex items-center justify-center bg-black">
          <div className="text-center">
            <div className="text-6xl text-[#3ECBFF] mb-4">\u25b6</div>
            <div className="font-medium">{lesson.title}</div>
            <div className="text-sm text-[#B4BCCB] mt-1">{lesson.duration}</div>
          </div>
        </div>
        <div className="h-14 flex items-center justify-between px-6 border-t border-white/10">
          <button onClick={markComplete} className={`text-sm ${completed ? "text-[#3ECBFF]" : "text-[#B4BCCB]"}`}>{completed ? "\u2713 Completed" : "Mark Complete"}</button>
          {next && <button onClick={goNext} className="px-4 py-1.5 rounded-full bg-[#3ECBFF] text-[#02030A] text-sm">Next Lesson \u2192</button>}
        </div>
      </div>
      <aside className="w-80 border-l border-white/10 p-5 overflow-y-auto hidden lg:block">
        <h1 className="font-semibold mb-1">{lesson.title}</h1>
        <p className="text-xs text-[#B4BCCB] mb-4">{mod.title} \u00b7 {lesson.duration}</p>
        <div className="text-xs text-[#3ECBFF] mb-1">OBJECTIVE</div>
        <p className="text-sm mb-4">{lesson.objective}</p>
        <div className="text-xs text-[#3ECBFF] mb-1">NOTES</div>
        <textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Add notes..." className="w-full h-24 bg-[#0A0E1E] border border-white/10 rounded p-2 text-sm" />
      </aside>
    </div>
  );
}

export default function LearnPage() {
  return (
    <Suspense fallback={<div className="p-10">Loading...</div>}>
      <Player />
    </Suspense>
  );
}
