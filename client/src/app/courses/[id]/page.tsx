"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

interface Lesson {
  id: string;
  title: string;
  duration: string;
  youtubeUrl: string;
}

interface Section {
  id: string;
  title: string;
  totalLabel: string;
  lessons: Lesson[];
}

interface ReplyItem {
  id: number;
  author: string;
  verified?: boolean;
  text: string;
  timeAgo: string;
}

interface QuestionItem {
  id: number;
  author: string;
  text: string;
  timeAgo: string;
  replies: ReplyItem[];
}

const SECTIONS: Section[] = [
  {
    id: "sec-1",
    title: "Module 1: Authentication & Error Handling",
    totalLabel: "3 Lessons · 1h 14m",
    lessons: [
      {
        id: "1.1",
        title: "Project Overview & Auth Flow",
        duration: "24m",
        youtubeUrl: "https://www.youtube.com/watch?v=kf6yyxMck8Y",
      },
      {
        id: "1.2",
        title: "OTP Activation & JWT Tokens",
        duration: "26m",
        youtubeUrl: "https://www.youtube.com/watch?v=w1fkGHGZs1Q",
      },
      {
        id: "1.3",
        title: "Protected Routes & Error Boundaries",
        duration: "24m",
        youtubeUrl: "https://www.youtube.com/watch?v=VeVahOuZIr8",
      },
    ],
  },
  {
    id: "sec-2",
    title: "Module 2: Course Builder, Orders & Q&A",
    totalLabel: "2 Lessons · 1h 12m",
    lessons: [
      {
        id: "2.1",
        title: "Admin Sidebar & Course Creation",
        duration: "38m",
        youtubeUrl: "https://www.youtube.com/watch?v=w1fkGHGZs1Q",
      },
      {
        id: "2.2",
        title: "Orders, Reviews & Notifications",
        duration: "34m",
        youtubeUrl: "https://www.youtube.com/watch?v=VeVahOuZIr8",
      },
    ],
  },
];

const INITIAL_QUESTIONS: QuestionItem[] = [
  {
    id: 1,
    author: "Ayesha Khan",
    text: "How should we structure protected routes before connecting the backend API?",
    timeAgo: "2 hours ago",
    replies: [
      {
        id: 11,
        author: "Hira Mansha",
        verified: true,
        text: "Guard the dashboard/course routes via auth context and fall back to local session state during frontend review.",
        timeAgo: "1 hour ago",
      },
    ],
  },
];

function getYouTubeId(url: string): string {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtu.be")) {
      return parsed.pathname.replace("/", "").slice(0, 11);
    }
    return parsed.searchParams.get("v")?.slice(0, 11) || "kf6yyxMck8Y";
  } catch {
    return "kf6yyxMck8Y";
  }
}

export default function CourseAccessPage() {
  const params = useParams<{ id: string }>();
  const courseId = params?.id || "mern-lms-ts";

  const [dark, setDark] = useState(true);
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    "sec-1": true,
    "sec-2": true,
  });
  const [activeLesson, setActiveLesson] = useState<Lesson>(SECTIONS[0].lessons[0]);
  const [completedIds, setCompletedIds] = useState<string[]>(["1.1"]);

  const [questionDraft, setQuestionDraft] = useState("");
  const [questions, setQuestions] = useState<QuestionItem[]>(INITIAL_QUESTIONS);
  const [expandedReplies, setExpandedReplies] = useState<Record<number, boolean>>({ 1: true });
  const [answerDrafts, setAnswerDrafts] = useState<Record<number, string>>({});

  const allLessons = useMemo(
    () => SECTIONS.flatMap((section) => section.lessons),
    []
  );

  useEffect(() => {
    try {
      const savedQa = localStorage.getItem(`learnhub_qa_v2_${courseId}`);
      if (savedQa) setQuestions(JSON.parse(savedQa));
      const savedDone = localStorage.getItem(`learnhub_done_v2_${courseId}`);
      if (savedDone) setCompletedIds(JSON.parse(savedDone));
    } catch {
      // ignore storage errors
    }
  }, [courseId]);

  function persistQuestions(next: QuestionItem[]) {
    setQuestions(next);
    try {
      localStorage.setItem(`learnhub_qa_v2_${courseId}`, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  }

  function toggleComplete(lessonId: string) {
    setCompletedIds((prev) => {
      const next = prev.includes(lessonId)
        ? prev.filter((id) => id !== lessonId)
        : [...prev, lessonId];
      try {
        localStorage.setItem(`learnhub_done_v2_${courseId}`, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }

  function handleAskQuestion(e: React.FormEvent) {
    e.preventDefault();
    if (!questionDraft.trim()) return;
    const next: QuestionItem[] = [
      {
        id: Date.now(),
        author: "Student",
        text: questionDraft.trim(),
        timeAgo: "just now",
        replies: [],
      },
      ...questions,
    ];
    persistQuestions(next);
    setQuestionDraft("");
  }

  function handleAddAnswer(questionId: number) {
    const text = (answerDrafts[questionId] || "").trim();
    if (!text) return;
    const next = questions.map((q) =>
      q.id === questionId
        ? {
            ...q,
            replies: [
              ...q.replies,
              {
                id: Date.now(),
                author: "Instructor",
                verified: true,
                text,
                timeAgo: "just now",
              },
            ],
          }
        : q
    );
    persistQuestions(next);
    setAnswerDrafts((prev) => ({ ...prev, [questionId]: "" }));
    setExpandedReplies((prev) => ({ ...prev, [questionId]: true }));
  }

  const currentIndex = allLessons.findIndex((item) => item.id === activeLesson.id);
  const nextLesson = currentIndex >= 0 ? allLessons[currentIndex + 1] : undefined;
  const progressPct = Math.round((completedIds.length / allLessons.length) * 100);
  const embedId = getYouTubeId(activeLesson.youtubeUrl);

  return (
    <div
      className={
        dark
          ? "min-h-screen bg-[#05070c] text-white"
          : "min-h-screen bg-slate-50 text-slate-900"
      }
    >
      <header
        className={
          dark
            ? "sticky top-0 z-20 border-b border-slate-800/80 bg-[#05070c]/95 backdrop-blur"
            : "sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur"
        }
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-2xl font-bold tracking-tight">
            Learn<span className="text-amber-400">Hub</span>
          </Link>

          <nav className="flex items-center gap-6 text-sm">
            <Link href="/" className="hover:text-amber-400">
              Home
            </Link>
            <Link href={`/courses/${courseId}`} className="font-medium text-amber-400">
              Courses
            </Link>
            <Link href="/dashboard" className="hover:text-amber-400">
              Dashboard
            </Link>
            <Link href="/admin" className="hover:text-amber-400">
              Admin
            </Link>
            <button
              type="button"
              onClick={() => setDark((d) => !d)}
              className="rounded-full border border-slate-700 px-2.5 py-1 text-xs"
              aria-label="Toggle theme"
            >
              {dark ? "☀" : "☾"}
            </button>
            <Link
              href="/profile"
              className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-400 text-xs font-bold text-slate-950"
            >
              H
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 py-8 lg:grid-cols-12">
        <section className="space-y-6 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800/80 bg-[#0b101b] px-5 py-4">
            <div>
              <p className="text-xs uppercase tracking-wider text-amber-400">
                Lesson {activeLesson.id} · {progressPct}% Completed
              </p>
              <h1 className="text-xl font-semibold">{activeLesson.title}</h1>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => toggleComplete(activeLesson.id)}
                className="rounded-lg border border-slate-700 px-3.5 py-2 text-xs font-medium hover:border-amber-400"
              >
                {completedIds.includes(activeLesson.id) ? "Completed ✓" : "Mark Complete"}
              </button>
              {nextLesson && (
                <button
                  type="button"
                  onClick={() => setActiveLesson(nextLesson)}
                  className="rounded-lg bg-amber-400 px-3.5 py-2 text-xs font-semibold text-slate-950 hover:bg-amber-300"
                >
                  Next Lesson →
                </button>
              )}
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-slate-800 bg-black">
            <iframe
              key={embedId}
              src={`https://www.youtube-nocookie.com/embed/${embedId}`}
              title={activeLesson.title}
              className="aspect-video w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>

          <form onSubmit={handleAskQuestion} className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-400 text-sm font-bold text-slate-950">
                S
              </div>
              <textarea
                rows={3}
                value={questionDraft}
                onChange={(e) => setQuestionDraft(e.target.value)}
                placeholder="Ask a question about this lesson..."
                className="w-full rounded-lg border border-slate-700 bg-[#0b101b] p-3.5 text-sm outline-none focus:border-amber-400"
              />
            </div>
            <div className="flex justify-end">
              <button
                type="submit"
                className="rounded-md bg-amber-400 px-5 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-300"
              >
                Submit Question
              </button>
            </div>
          </form>

          <div className="space-y-6 pt-2">
            {questions.map((q) => {
              const isOpen = !!expandedReplies[q.id];
              return (
                <div key={q.id} className="space-y-3 border-b border-slate-800/70 pb-5">
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-700 text-xs font-bold text-white">
                      {q.author.slice(0, 1).toUpperCase()}
                    </div>
                    <div className="min-w-0 flex-1 space-y-1">
                      <p className="text-sm font-semibold">{q.author}</p>
                      <p className="text-sm text-slate-200">{q.text}</p>
                      <p className="text-[11px] text-slate-500">{q.timeAgo}</p>

                      <button
                        type="button"
                        onClick={() =>
                          setExpandedReplies((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                        }
                        className="pt-1 text-xs text-slate-400 hover:text-white"
                      >
                        {isOpen ? "Hide Replies" : "Show Replies"} · {q.replies.length}
                      </button>

                      {isOpen && (
                        <div className="mt-3 space-y-3 pl-3">
                          {q.replies.map((r) => (
                            <div key={r.id} className="flex items-start gap-2.5">
                              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-400 text-[11px] font-bold text-slate-950">
                                {r.author.slice(0, 1).toUpperCase()}
                              </div>
                              <div>
                                <p className="text-xs font-semibold">
                                  {r.author}
                                  {r.verified && (
                                    <span className="ml-1.5 inline-block rounded-full bg-amber-400 px-1.5 text-[10px] font-semibold text-slate-950">
                                      Instructor
                                    </span>
                                  )}
                                </p>
                                <p className="text-xs text-slate-200">{r.text}</p>
                                <p className="text-[10px] text-slate-500">{r.timeAgo}</p>
                              </div>
                            </div>
                          ))}

                          <div className="flex items-center gap-3 border-b border-slate-700 pb-1.5">
                            <input
                              type="text"
                              value={answerDrafts[q.id] || ""}
                              onChange={(e) =>
                                setAnswerDrafts((prev) => ({ ...prev, [q.id]: e.target.value }))
                              }
                              placeholder="Write a reply..."
                              className="flex-1 bg-transparent text-xs outline-none"
                            />
                            <button
                              type="button"
                              onClick={() => handleAddAnswer(q.id)}
                              className="text-xs font-medium text-amber-400 hover:text-amber-300"
                            >
                              Reply
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <aside className="space-y-4 lg:col-span-4">
          <div className="rounded-xl border border-slate-800/80 bg-[#0b101b] p-4">
            <div className="mb-3 flex items-center justify-between text-xs text-slate-400">
              <span>Course Curriculum</span>
              <span>
                {completedIds.length}/{allLessons.length} done
              </span>
            </div>

            <div className="space-y-4">
              {SECTIONS.map((sec) => {
                const isOpen = !!openSections[sec.id];
                return (
                  <div key={sec.id} className="border-b border-slate-800 pb-4 last:border-b-0 last:pb-0">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenSections((prev) => ({ ...prev, [sec.id]: !prev[sec.id] }))
                      }
                      className="flex w-full items-start justify-between text-left"
                    >
                      <div>
                        <h2 className="text-sm font-semibold leading-snug">{sec.title}</h2>
                        <p className="mt-1 text-xs text-slate-400">{sec.totalLabel}</p>
                      </div>
                      <span className="ml-3 text-slate-400">{isOpen ? "⌃" : "⌄"}</span>
                    </button>

                    {isOpen && (
                      <div className="mt-3 space-y-1.5">
                        {sec.lessons.map((lesson) => {
                          const active = activeLesson.id === lesson.id;
                          const done = completedIds.includes(lesson.id);
                          return (
                            <button
                              key={lesson.id}
                              type="button"
                              onClick={() => setActiveLesson(lesson)}
                              className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs ${
                                active
                                  ? "bg-amber-400/15 text-amber-300"
                                  : "text-slate-300 hover:bg-slate-900"
                              }`}
                            >
                              <span>
                                {done ? "✓ " : ""}
                                {lesson.id} {lesson.title}
                              </span>
                              <span className="text-slate-400">{lesson.duration}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}
