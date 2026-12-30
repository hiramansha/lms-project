"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

interface LessonItem {
  id: string;
  title: string;
  duration: string;
  youtubeUrl: string;
}

interface QuestionItem {
  id: number;
  author: string;
  question: string;
  reply?: string;
}

interface ReviewItem {
  id: number;
  author: string;
  rating: number;
  comment: string;
}

const LESSONS: LessonItem[] = [
  {
    id: "1.1",
    title: "Architecture & Dynamic Hero",
    duration: "14:20",
    youtubeUrl: "https://www.youtube.com/watch?v=kf6yyxMck8Y",
  },
  {
    id: "1.2",
    title: "Admin & Course Builder UI",
    duration: "21:10",
    youtubeUrl: "https://www.youtube.com/watch?v=w1fkGHGZs1Q",
  },
  {
    id: "1.3",
    title: "Orders, Q&A & Notifications",
    duration: "18:05",
    youtubeUrl: "https://www.youtube.com/watch?v=VeVahOuZIr8",
  },
];

function getYouTubeId(url: string): string {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtu.be")) {
      return parsed.pathname.replace("/", "").slice(0, 11);
    }
    return parsed.searchParams.get("v")?.slice(0, 11) || "VeVahOuZIr8";
  } catch {
    return "VeVahOuZIr8";
  }
}

export default function CourseAccessPage() {
  const params = useParams<{ id: string }>();
  const courseId = params?.id || "mern-lms-ts";

  const [enrolled, setEnrolled] = useState(false);
  const [activeLesson, setActiveLesson] = useState<LessonItem>(LESSONS[0]);
  const [tab, setTab] = useState<"lessons" | "qa" | "reviews">("lessons");

  const [questions, setQuestions] = useState<QuestionItem[]>([
    {
      id: 1,
      author: "Amina",
      question: "How is course access protected before checkout?",
      reply: "Un-enrolled users only see preview metadata until order confirmation.",
    },
  ]);
  const [newQuestion, setNewQuestion] = useState("");

  const [reviews, setReviews] = useState<ReviewItem[]>([
    {
      id: 1,
      author: "Tariq",
      rating: 5,
      comment: "Clear breakdown of auth, courses, and admin flows.",
    },
  ]);
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(`learnhub_enrolled_${courseId}`);
      if (saved === "true") setEnrolled(true);
    } catch {
      // ignore storage errors
    }
  }, [courseId]);

  function handleEnroll() {
    setEnrolled(true);
    try {
      localStorage.setItem(`learnhub_enrolled_${courseId}`, "true");
    } catch {
      // ignore storage errors
    }
  }

  function handleAskQuestion(e: React.FormEvent) {
    e.preventDefault();
    if (!newQuestion.trim()) return;
    setQuestions((prev) => [
      { id: Date.now(), author: "Student", question: newQuestion.trim() },
      ...prev,
    ]);
    setNewQuestion("");
  }

  function handleAddReview(e: React.FormEvent) {
    e.preventDefault();
    if (!reviewText.trim()) return;
    setReviews((prev) => [
      { id: Date.now(), author: "Student", rating, comment: reviewText.trim() },
      ...prev,
    ]);
    setReviewText("");
  }

  const embedId = getYouTubeId(activeLesson.youtubeUrl);

  return (
    <div className="min-h-screen bg-[#070b14] text-white">
      <header className="border-b border-slate-800 bg-[#0d1422]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Link href="/" className="text-xl font-bold">
            Learn<span className="text-amber-400">Hub</span>
          </Link>
          <div className="flex gap-3 text-xs">
            <Link href="/dashboard" className="rounded-lg border border-slate-700 px-3 py-1.5 hover:border-amber-400">
              Dashboard
            </Link>
            <Link href="/admin" className="rounded-lg border border-slate-700 px-3 py-1.5 hover:border-amber-400">
              Admin
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-5 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-[#0d1422] p-5">
          <div>
            <p className="text-xs text-amber-400">Course ID: {courseId}</p>
            <h1 className="text-2xl font-bold">{activeLesson.title}</h1>
          </div>
          {!enrolled ? (
            <button
              onClick={handleEnroll}
              className="rounded-xl bg-amber-400 px-5 py-2.5 text-sm font-semibold text-black hover:bg-amber-300"
            >
              Enroll &amp; Unlock Course
            </button>
          ) : (
            <span className="rounded-full border border-emerald-400/40 bg-emerald-400/10 px-4 py-1.5 text-xs text-emerald-300">
              Access Unlocked ✓
            </span>
          )}
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-800 bg-black">
          <iframe
            key={embedId}
            src={`https://www.youtube-nocookie.com/embed/${embedId}`}
            title={activeLesson.title}
            className="aspect-video w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        <div className="flex gap-2">
          {(["lessons", "qa", "reviews"] as const).map((item) => (
            <button
              key={item}
              onClick={() => setTab(item)}
              className={`rounded-lg px-4 py-2 text-xs font-semibold uppercase ${
                tab === item
                  ? "bg-amber-400 text-black"
                  : "border border-slate-700 bg-[#0d1422] text-slate-300"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {tab === "lessons" && (
          <div className="space-y-2 rounded-2xl border border-slate-800 bg-[#0d1422] p-5">
            {LESSONS.map((lesson) => (
              <button
                key={lesson.id}
                onClick={() => setActiveLesson(lesson)}
                className="flex w-full items-center justify-between rounded-xl border border-slate-800 bg-[#070b14] px-4 py-3 text-left text-sm hover:border-amber-400"
              >
                <span>
                  {lesson.id} — {lesson.title}
                </span>
                <span className="text-xs text-slate-400">{lesson.duration}</span>
              </button>
            ))}
          </div>
        )}

        {tab === "qa" && (
          <div className="space-y-4 rounded-2xl border border-slate-800 bg-[#0d1422] p-5">
            <form onSubmit={handleAskQuestion} className="flex gap-2">
              <input
                type="text"
                value={newQuestion}
                onChange={(e) => setNewQuestion(e.target.value)}
                placeholder="Ask a question about this lesson..."
                className="flex-1 rounded-lg border border-slate-700 bg-[#070b14] px-3 py-2 text-sm outline-none focus:border-amber-400"
              />
              <button
                type="submit"
                className="rounded-lg bg-amber-400 px-4 py-2 text-xs font-semibold text-black"
              >
                Ask
              </button>
            </form>
            {questions.map((q) => (
              <div key={q.id} className="rounded-xl border border-slate-800 bg-[#070b14] p-4 text-sm">
                <p className="font-semibold text-amber-300">
                  {q.author}: {q.question}
                </p>
                {q.reply && <p className="mt-1 text-slate-400">Reply: {q.reply}</p>}
              </div>
            ))}
          </div>
        )}

        {tab === "reviews" && (
          <div className="space-y-4 rounded-2xl border border-slate-800 bg-[#0d1422] p-5">
            <form onSubmit={handleAddReview} className="flex flex-wrap gap-2">
              <select
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                className="rounded-lg border border-slate-700 bg-[#070b14] px-3 py-2 text-sm"
              >
                {[5, 4, 3, 2, 1].map((n) => (
                  <option key={n} value={n}>
                    {n} Stars
                  </option>
                ))}
              </select>
              <input
                type="text"
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                placeholder="Write a course review..."
                className="min-w-[220px] flex-1 rounded-lg border border-slate-700 bg-[#070b14] px-3 py-2 text-sm outline-none focus:border-amber-400"
              />
              <button
                type="submit"
                className="rounded-lg bg-amber-400 px-4 py-2 text-xs font-semibold text-black"
              >
                Submit Review
              </button>
            </form>
            {reviews.map((r) => (
              <div key={r.id} className="rounded-xl border border-slate-800 bg-[#070b14] p-4 text-sm">
                <p className="font-semibold text-amber-300">
                  {r.author} · {"★".repeat(r.rating)}
                </p>
                <p className="mt-1 text-slate-300">{r.comment}</p>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
