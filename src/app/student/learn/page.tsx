"use client";
import { useState } from "react";

export default function CoursePlayer() {
  const [notes, setNotes] = useState("");
  return (
    <div className="flex h-screen bg-background">
      <div className="flex-1 flex flex-col">
        <div className="flex-1 flex items-center justify-center bg-black">
          <div className="text-center text-muted">
            <div className="text-5xl mb-3">▶</div>
            <div>Entry, Exit and Invalidation</div>
          </div>
        </div>
        <div className="h-16 flex items-center justify-between px-6 border-t border-border text-sm">
          <span className="text-cyan">Next Lesson ▶</span>
          <span className="text-muted">Module 3 · 5 of 6</span>
        </div>
      </div>
      <aside className="w-96 border-l border-border p-6">
        <h1 className="text-lg font-semibold mb-4">Entry, Exit and Invalidation</h1>
        <textarea value={notes} onChange={(e) => setNotes(e.target.value)} className="w-full h-24 bg-card border border-border rounded p-3 text-sm" placeholder="Notes..." />
        <button className="mt-4 w-full py-2 rounded-lg bg-cyan text-background text-sm">Next Lesson</button>
      </aside>
    </div>
  );
}
