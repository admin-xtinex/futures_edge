"use client";

import { useState } from "react";

const questions = [
  { q: "What is the main risk of using high leverage?", options: ["Higher profit only", "Liquidation can occur faster", "No need for stop-loss", "Better fills"], correct: 1 },
  { q: "An invalidation level is:", options: ["Where you hope it works", "Where your thesis is no longer valid", "Always 1%", "The funding rate"], correct: 1 },
];

export default function QuizPage() {
  const [answers, setAnswers] = useState<number[]>([-1, -1]);
  const [submitted, setSubmitted] = useState(false);
  const score = answers.reduce((acc, a, i) => acc + (a === questions[i].correct ? 1 : 0), 0);
  const percent = Math.round((score / questions.length) * 100);

  const submit = () => {
    const results = JSON.parse(localStorage.getItem("quizResults") || "[]");
    results.push({ module: "Module 3", score: percent, passed: percent >= 80, date: new Date().toISOString() });
    localStorage.setItem("quizResults", JSON.stringify(results));
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-xl mx-auto p-10 text-center">
        <div className="text-4xl text-cyan mb-2">{percent}%</div>
        <div className="mb-6">{percent >= 80 ? "Passed" : "Not passed"}</div>
        <button onClick={() => { setSubmitted(false); setAnswers([-1, -1]); }} className="px-5 py-2 border border-border rounded-full text-sm">Retake</button>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto p-6 md:p-10">
      <h1 className="text-2xl font-semibold mb-6">Module 3 Quiz</h1>
      {questions.map((item, qi) => (
        <div key={qi} className="mb-6 border border-border rounded-xl p-5">
          <div className="font-medium mb-3">{qi + 1}. {item.q}</div>
          {item.options.map((opt, oi) => (
            <label key={oi} className="flex items-center gap-2 text-sm mb-2 cursor-pointer">
              <input type="radio" name={`q${qi}`} checked={answers[qi] === oi} onChange={() => { const n = [...answers]; n[qi] = oi; setAnswers(n); }} />
              {opt}
            </label>
          ))}
        </div>
      ))}
      <button onClick={submit} disabled={answers.includes(-1)} className="px-6 py-2.5 rounded-full bg-cyan text-background text-sm disabled:opacity-50">Submit</button>
    </div>
  );
}
