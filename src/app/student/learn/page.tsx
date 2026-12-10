"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { Suspense, useState, useRef } from "react";
import Link from "next/link";
import { getLesson, getNextLesson } from "@/lib/curriculum";

const SAMPLE_VIDEO = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";

function Player() {
  const params = useSearchParams();
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null);
  const moduleId = params.get("module") || "m1";
  const lessonId = params.get("lesson") || "m1-l1";
  const [notes, setNotes] = useState("");
  const [completed, setCompleted] = useState(false);

  const data = getLesson(moduleId, lessonId);
  if (!data) return <div className="p-10 text-center">Lesson not found</div>;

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
    <div className="flex h-[calc(100vh-56px)] bg-[#02030A]">
      <aside className="w-60 border-r border-white/10 overflow-y-auto hidden md:block">
        <div className="p-4 text-xs text-[#B4BCCB] border-b border-white/10">{mod.title}</div>
        {mod.lessons.map((l, i) => (
          <Link key={l.id} href={`/student/learn?module=${mod.id}&lesson=${l.id}`} className={`block px-4 py-2 text-sm ${l.id === lessonId ? "bg-[#3ECBFF]/15 text-[#3ECBFF]" : "hover:bg-white/5"}`}>
            {i + 1}. {l.title}
          </Link>
        ))}
      </aside>
      <div className="flex-1 flex flex-col">
        <div className="bg-black">
          <video ref={videoRef} src={lesson.video || SAMPLE_VIDEO} className="w-full aspect-video" controls key={lessonId} />
        </div>
        <div className="h-12 flex items-center justify-between px-4 border-b border-white/10">
          <div className="text-sm"><span className="text-[#3ECBFF]">{mod.num}</span> | {lesson.title}</div>
          <div className="flex gap-3">
            <button onClick={markComplete} className={`text-sm px-3 py-1 rounded ${completed ? "text-[#3ECBFF]" : "text-[#B4BCCB] border border-white/20"}`}>{completed ? "Completed" : "Mark Complete"}</button>
            {next && <button onClick={goNext} className="text-sm px-4 py-1 rounded-full bg-[#3ECBFF] text-[#02030A] font-medium">Next</button>}
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-6">
          <div className="text-xs text-[#3ECBFF] mb-1">OBJECTIVE</div>
          <p className="text-[#B4BCCB] mb-4">{lesson.objective}</p>
        </div>
      </div>
      <aside className="w-64 border-l border-white/10 p-4 hidden lg:block">
        <div className="text-xs text-[#3ECBFF] mb-2">NOTES</div>
        <textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Your notes..." className="w-full h-40 bg-[#0A0E1E] border border-white/10 rounded p-2 text-sm" />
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
