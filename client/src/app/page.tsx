"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

interface User {
  id?: string;
  name: string;
  email?: string;
  role: "student" | "instructor" | "admin";
}

interface Course {
  id: string;
  title: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  instructorName: string;
  lessonsCount: number;
  summary: string;
}

const COURSES: Course[] = [
  {
    id: "ui-ux-systems",
    title: "UI/UX Design Systems & Prototyping",
    level: "Intermediate",
    instructorName: "Prof. Nicole Chen",
    lessonsCount: 18,
    summary: "Tokens, responsive grids, accessible components, and interactive states.",
  },
  {
    id: "fullstack-nextjs",
    title: "Full-Stack Next.js, Node & MongoDB",
    level: "Advanced",
    instructorName: "Tariq Mahmood",
    lessonsCount: 24,
    summary: "JWT auth, REST APIs, enrollments, lesson tracking, and deployment.",
  },
  {
    id: "react-foundations",
    title: "React & TypeScript Foundations",
    level: "Beginner",
    instructorName: "Sana Tariq",
    lessonsCount: 12,
    summary: "Components, hooks, state management, and clean UI patterns.",
  },
];

export default function HomePage() {
  const [user, setUser] = useState<User | null>(null);
  const [enrolledIds, setEnrolledIds] = useState<string[]>(["ui-ux-systems"]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    try {
      const rawUser = localStorage.getItem("lms_user");
      if (rawUser) setUser(JSON.parse(rawUser));

      const rawEnrolled = localStorage.getItem("lms_enrolled");
      if (rawEnrolled) setEnrolledIds(JSON.parse(rawEnrolled));
    } catch {
      // ignore storage errors
    }
  }, []);

  function handleEnroll(courseId: string) {
    setEnrolledIds((prev) => {
      const next = prev.includes(courseId) ? prev : [...prev, courseId];
      try {
        localStorage.setItem("lms_enrolled", JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }

  function handleLogout() {
    localStorage.removeItem("lms_token");
    localStorage.removeItem("lms_user");
    setUser(null);
  }

  const filteredCourses = COURSES.filter(
    (c) =>
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.instructorName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#070b14] text-white">
      <header className="border-b border-slate-800 bg-[#0d1422]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4">
          <Link href="/" className="text-xl font-bold">
            Learn<span className="text-amber-400">Hub</span>
          </Link>

          <div className="flex flex-1 items-center justify-end gap-3">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search courses..."
              className="w-full max-w-xs rounded-lg border border-slate-700 bg-[#070b14] px-3 py-2 text-sm outline-none focus:border-amber-400"
            />

            {user ? (
              <div className="flex items-center gap-3">
                <span className="rounded-full border border-amber-400/40 px-3 py-1.5 text-xs text-amber-300">
                  {user.name} ({user.role})
                </span>
                <button
                  onClick={handleLogout}
                  className="rounded-lg bg-slate-800 px-3 py-2 text-xs font-medium hover:bg-slate-700"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  href="/login"
                  className="rounded-lg border border-slate-700 px-3.5 py-2 text-xs font-medium hover:border-amber-400"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="rounded-lg bg-amber-400 px-3.5 py-2 text-xs font-semibold text-black hover:bg-amber-300"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-5 py-10">
        <section className="rounded-2xl border border-amber-400/20 bg-[#0d1422] p-7">
          <p className="text-xs font-semibold tracking-widest text-amber-400">
            ACADEMY LIVE LMS
          </p>
          <h1 className="mt-2 text-3xl font-bold">
            Build real software &amp; product skills
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            Browse courses, track your enrollments, and continue straight into your
            lessons.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-800 bg-[#070b14] p-4">
              <p className="text-xs text-slate-400">Available Courses</p>
              <p className="mt-1 text-2xl font-bold text-amber-400">
                {COURSES.length}
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#070b14] p-4">
              <p className="text-xs text-slate-400">Enrolled Courses</p>
              <p className="mt-1 text-2xl font-bold text-amber-400">
                {enrolledIds.length}
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#070b14] p-4">
              <p className="text-xs text-slate-400">Account Status</p>
              <p className="mt-1 text-2xl font-bold text-amber-400">
                {user ? "Signed In" : "Guest"}
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Course Catalog</h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {filteredCourses.map((course) => {
              const isEnrolled = enrolledIds.includes(course.id);
              return (
                <article
                  key={course.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0d1422] p-5"
                >
                  <div>
                    <span className="rounded bg-amber-400/15 px-2.5 py-1 text-xs font-medium text-amber-300">
                      {course.level}
                    </span>
                    <h3 className="mt-3 text-lg font-semibold">{course.title}</h3>
                    <p className="mt-1 text-xs text-slate-400">
                      {course.instructorName} · {course.lessonsCount} lessons
                    </p>
                    <p className="mt-3 text-sm text-slate-300">{course.summary}</p>
                  </div>

                  <button
                    onClick={() => handleEnroll(course.id)}
                    className={`mt-6 w-full rounded-lg py-2.5 text-sm font-semibold ${
                      isEnrolled
                        ? "border border-amber-400/40 bg-amber-400/10 text-amber-300"
                        : "bg-amber-400 text-black hover:bg-amber-300"
                    }`}
                  >
                    {isEnrolled ? "Enrolled ✓" : "Enroll Now"}
                  </button>
                </article>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
