"use client";
import { useEffect, useState } from "react";

export default function ProgressPage() {
  const [results, setResults] = useState<any[]>([]);
  useEffect(() => {
    setResults(JSON.parse(localStorage.getItem("quizResults") || "[]"));
  }, []);
  return (
    <div className="max-w-4xl mx-auto p-6 md:p-10">
      <h1 className="text-2xl font-semibold mb-6">My Progress</h1>
      <div className="grid md:grid-cols-3 gap-4 mb-8">
        <div className="border border-border rounded-xl p-5"><div className="text-3xl text-cyan">42%</div><div className="text-sm text-muted">Completion</div></div>
        <div className="border border-border rounded-xl p-5"><div className="text-3xl">{results.length}</div><div className="text-sm text-muted">Quizzes</div></div>
      </div>
      {results.map((r, i) => (
        <div key={i} className="flex justify-between p-4 border border-border rounded-xl mb-2">
          <span>{r.module}</span><span className={r.passed ? "text-cyan" : "text-yellow"}>{r.score}%</span>
        </div>
      ))}
    </div>
  );
}
