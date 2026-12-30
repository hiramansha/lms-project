"use client";

import Link from "next/link";
import { useState } from "react";

interface CreatedCourse {
  id: string;
  title: string;
  level: string;
  moduleTitle: string;
  lessonTitle: string;
  videoUrl: string;
}

export default function InstructorPage() {
  const [title, setTitle] = useState("");
  const [level, setLevel] = useState("Intermediate");
  const [moduleTitle, setModuleTitle] = useState("Module 1: Foundations");
  const [lessonTitle, setLessonTitle] = useState("");
  const [videoUrl, setVideoUrl] = useState(
    "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
  );
  const [courses, setCourses] = useState<CreatedCourse[]>([]);
  const [statusMessage, setStatusMessage] = useState("");

  async function handleCreateCourse(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !lessonTitle.trim()) return;

    const payload: CreatedCourse = {
      id: `course-${Date.now()}`,
      title: title.trim(),
      level,
      moduleTitle: moduleTitle.trim() || "Module 1: Foundations",
      lessonTitle: lessonTitle.trim(),
      videoUrl: videoUrl.trim(),
    };

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
      const token = localStorage.getItem("lms_token");

      const res = await fetch(`${apiUrl}/courses`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          title: payload.title,
          modules: [
            {
              title: payload.moduleTitle,
              lessons: [
                {
                  title: payload.lessonTitle,
                  videoUrl: payload.videoUrl,
                },
              ],
            },
          ],
        }),
      });

      if (res.ok) {
        setStatusMessage("Course published to backend API ✓");
      } else {
        setStatusMessage("Saved in studio preview (login as instructor for API save).");
      }
    } catch {
      setStatusMessage("Saved in studio preview (backend offline).");
    }

    setCourses((prev) => [payload, ...prev]);
    setTitle("");
    setLessonTitle("");
  }

  return (
    <div className="min-h-screen bg-[#070b14] text-white">
      <header className="border-b border-slate-800 bg-[#0d1422]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Link href="/" className="text-xl font-bold">
            Learn<span className="text-amber-400">Hub</span>
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="rounded-lg border border-slate-700 px-3.5 py-2 text-xs hover:border-amber-400"
            >
              Catalog
            </Link>
            <Link
              href="/dashboard"
              className="rounded-lg border border-slate-700 px-3.5 py-2 text-xs hover:border-amber-400"
            >
              Dashboard
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-5 py-10 lg:grid-cols-12">
        <form
          onSubmit={handleCreateCourse}
          className="space-y-4 rounded-2xl border border-slate-800 bg-[#0d1422] p-6 lg:col-span-6"
        >
          <h1 className="text-2xl font-bold text-amber-400">Instructor Studio</h1>
          <p className="text-xs text-slate-400">
            Create a new course, add its first module and lesson, and preview it.
          </p>

          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Course title (e.g., Next.js App Router Mastery)"
            className="w-full rounded-lg border border-slate-700 bg-[#070b14] p-3 text-sm outline-none focus:border-amber-400"
            required
          />

          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className="w-full rounded-lg border border-slate-700 bg-[#070b14] p-3 text-sm outline-none focus:border-amber-400"
          >
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>

          <input
            type="text"
            value={moduleTitle}
            onChange={(e) => setModuleTitle(e.target.value)}
            placeholder="Module title"
            className="w-full rounded-lg border border-slate-700 bg-[#070b14] p-3 text-sm outline-none focus:border-amber-400"
          />

          <input
            type="text"
            value={lessonTitle}
            onChange={(e) => setLessonTitle(e.target.value)}
            placeholder="First lesson title"
            className="w-full rounded-lg border border-slate-700 bg-[#070b14] p-3 text-sm outline-none focus:border-amber-400"
            required
          />

          <input
            type="url"
            value={videoUrl}
            onChange={(e) => setVideoUrl(e.target.value)}
            placeholder="Video URL (MP4)"
            className="w-full rounded-lg border border-slate-700 bg-[#070b14] p-3 text-sm outline-none focus:border-amber-400"
            required
          />

          {statusMessage && (
            <p className="text-xs text-amber-300">{statusMessage}</p>
          )}

          <button
            type="submit"
            className="w-full rounded-lg bg-amber-400 py-3 text-sm font-semibold text-black hover:bg-amber-300"
          >
            Publish Course
          </button>
        </form>

        <section className="space-y-4 lg:col-span-6">
          <h2 className="text-lg font-semibold">Recently Created Courses</h2>

          {courses.length === 0 ? (
            <div className="rounded-2xl border border-slate-800 bg-[#0d1422] p-6 text-sm text-slate-400">
              No courses created in this session yet. Use the form to publish one.
            </div>
          ) : (
            <div className="space-y-3">
              {courses.map((course) => (
                <article
                  key={course.id}
                  className="rounded-2xl border border-slate-800 bg-[#0d1422] p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-semibold">{course.title}</h3>
                    <span className="rounded bg-amber-400/15 px-2.5 py-0.5 text-xs text-amber-300">
                      {course.level}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-slate-400">
                    {course.moduleTitle} · {course.lessonTitle}
                  </p>
                  <Link
                    href={`/courses/${course.id}`}
                    className="mt-4 inline-block text-xs font-semibold text-amber-400 hover:underline"
                  >
                    Open in Player →
                  </Link>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
