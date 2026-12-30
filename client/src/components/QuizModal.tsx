"use client";
import { useState } from "react";
import type { Quiz } from "@/types/lms";

export default function QuizModal({
  quiz,
  onClose,
}: {
  quiz: Quiz;
  onClose: () => void;
}) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const scorePct = quiz.questions.length
    ? Math.round(
        (quiz.questions.filter((q) => answers[q.id] === q.correctIndex).length /
          quiz.questions.length) *
          100
      )
    : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
      <div className="w-full max-w-lg space-y-4 rounded-2xl border border-amber-500/30 bg-[#191715] p-6 text-[#f3efe8]">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-amber-300">{quiz.title}</h3>
          <button onClick={onClose} className="text-sm text-white/60 hover:text-white">✕</button>
        </div>

        {quiz.questions.map((q, idx) => (
          <div key={q.id} className="space-y-2 rounded-xl bg-[#121110] p-3.5">
            <p className="text-sm font-medium">
              {idx + 1}. {q.prompt}
            </p>
            <div className="space-y-1.5">
              {q.options.map((opt, oIdx) => (
                <label key={opt} className="flex cursor-pointer items-center gap-2 text-xs">
                  <input
                    type="radio"
                    name={q.id}
                    checked={answers[q.id] === oIdx}
                    onChange={() => setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                  />
                  <span>{opt}</span>
                </label>
              ))}
            </div>
          </div>
        ))}

        {submitted ? (
          <div className="rounded-xl border border-amber-400/40 bg-amber-400/10 p-3 text-sm">
            Score: <strong>{scorePct}%</strong> —{" "}
            {scorePct >= quiz.passingScore ? "Passed ✓" : "Try again"}
          </div>
        ) : (
          <button
            onClick={() => setSubmitted(true)}
            className="w-full rounded-lg bg-amber-400 py-2.5 text-sm font-semibold text-black"
          >
            Submit Quiz
          </button>
        )}
      </div>
    </div>
  );
}
