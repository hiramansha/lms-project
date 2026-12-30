"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";

interface Lesson {
  id: string;
  title: string;
  duration: string;
  videoUrl: string;
}

interface CommentItem {
  id: number;
  author: string;
  text: string;
}

const LESSONS: Lesson[] = [
  {
    id: "1.1",
    title: "Course Overview & Setup",
    duration: "11:20",
    videoUrl: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  },
  {
    id: "1.2",
    title: "Core Architecture & State",
    duration: "18:45",
    videoUrl: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  },
  {
    id: "1.3",
    title: "API Integration & Deployment",
    duration: "22:10",
    videoUrl: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  },
];

export default function CoursePlayerPage() {
  const params = useParams<{ id: string }>();
  const courseId = params?.id || "course";

  const [activeLessonId, setActiveLessonId] = useState(LESSONS[0].id);
  const [completedIds, setCompletedIds] = useState<string[]>(["1.1"]);
  const [commentText, setCommentText] = useState("");
  const [comments, setComments] = useState<CommentItem[]>([
    { id: 1, author: "Amina", text: "Great pacing on the architecture breakdown." },
  ]);

  const activeLesson = LESSONS.find((l) => l.id === activeLessonId) || LESSONS[0];
  const progressPct = Math.round((completedIds.length / LESSONS.length) * 100);

  function toggleComplete(id: string) {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function handleAddComment(e: React.FormEvent) {
    e.preventDefault();
    if (!commentText.trim()) return;

    setComments((prev) => [
      { id: Date.now(), author: "Student", text: commentText.trim() },
      ...prev,
    ]);
    setCommentText("");
  }

  return (
    <div className="min-h-screen bg-[#070b14] text-white">
      <header className="border-b border-slate-800 bg-[#0d1422]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            <Link href="/" className="text-xl font-bold">
              Learn<span className="text-amber-400">Hub</span>
            </Link>
            <span className="text-xs text-slate-400">/ {courseId}</span>
          </div>

          <span className="rounded-full border border-amber-400/40 px-3 py-1 text-xs text-amber-300">
            {progressPct}% Completed
          </span>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-5 py-8 lg:grid-cols-12">
        <section className="space-y-5 lg:col-span-8">
          <div className="overflow-hidden rounded-2xl border border-slate-800 bg-black">
            <video
              key={activeLesson.id}
              src={activeLesson.videoUrl}
              controls
              className="aspect-video w-full"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-[#0d1422] p-5">
            <div>
              <h1 className="text-xl font-semibold">
                {activeLesson.id} — {activeLesson.title}
              </h1>
              <p className="mt-1 text-xs text-slate-400">
                Duration: {activeLesson.duration}
              </p>
            </div>

            <button
              onClick={() => toggleComplete(activeLesson.id)}
              className="rounded-lg bg-amber-400 px-4 py-2 text-xs font-semibold text-black hover:bg-amber-300"
            >
              {completedIds.includes(activeLesson.id)
                ? "Completed ✓"
                : "Mark Complete"}
            </button>
          </div>

          <div className="space-y-4 rounded-2xl border border-slate-800 bg-[#0d1422] p-5">
            <h2 className="text-base font-semibold text-amber-300">Discussion</h2>

            <form onSubmit={handleAddComment} className="flex gap-2">
              <input
                type="text"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Ask a question or leave a note..."
                className="flex-1 rounded-lg border border-slate-700 bg-[#070b14] px-3 py-2 text-sm outline-none focus:border-amber-400"
              />
              <button
                type="submit"
                className="rounded-lg bg-amber-400 px-4 py-2 text-xs font-semibold text-black hover:bg-amber-300"
              >
                Post
              </button>
            </form>

            <div className="space-y-2">
              {comments.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-slate-800 bg-[#070b14] p-3 text-sm"
                >
                  <span className="font-semibold text-amber-300">
                    {item.author}:{" "}
                  </span>
                  <span className="text-slate-200">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <aside className="space-y-4 lg:col-span-4">
          <div className="rounded-2xl border border-slate-800 bg-[#0d1422] p-5">
            <h2 className="text-base font-semibold text-amber-300">
              Course Lessons
            </h2>

            <div className="mt-4 space-y-2">
              {LESSONS.map((lesson) => {
                const isActive = lesson.id === activeLesson.id;
                const isDone = completedIds.includes(lesson.id);

                return (
                  <button
                    key={lesson.id}
                    onClick={() => setActiveLessonId(lesson.id)}
                    className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-3 text-left text-sm ${
                      isActive
                        ? "border-amber-400 bg-amber-400/15 text-amber-200"
                        : "border-slate-800 bg-[#070b14] text-slate-300 hover:border-slate-700"
                    }`}
                  >
                    <div>
                      <p className="font-medium">
                        {lesson.id} {lesson.title}
                      </p>
                      <p className="text-xs text-slate-400">{lesson.duration}</p>
                    </div>
                    <span className="text-xs">{isDone ? "✓" : "▶"}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}
