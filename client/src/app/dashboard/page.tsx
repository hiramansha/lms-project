"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

interface User {
  name: string;
  role: "student" | "instructor" | "admin";
}

interface EnrolledCourse {
  id: string;
  title: string;
  instructorName: string;
  progress: number;
  nextLesson: string;
}

const DEFAULT_COURSES: EnrolledCourse[] = [
  {
    id: "ui-ux-systems",
    title: "UI/UX Design Systems & Prototyping",
    instructorName: "Prof. Nicole Chen",
    progress: 65,
    nextLesson: "1.2 Core Architecture & State",
  },
  {
    id: "fullstack-nextjs",
    title: "Full-Stack Next.js, Node & MongoDB",
    instructorName: "Tariq Mahmood",
    progress: 25,
    nextLesson: "1.1 Course Overview & Setup",
  },
];

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [courses, setCourses] = useState<EnrolledCourse[]>(DEFAULT_COURSES);

  useEffect(() => {
    try {
      const rawUser = localStorage.getItem("lms_user");
      if (rawUser) setUser(JSON.parse(rawUser));

      const rawEnrolled = localStorage.getItem("lms_enrolled");
      if (rawEnrolled) {
        const ids: string[] = JSON.parse(rawEnrolled);
        if (ids.length > 0) {
          setCourses((prev) => {
            const existingIds = new Set(prev.map((c) => c.id));
            const extras = ids
              .filter((id) => !existingIds.has(id))
              .map((id) => ({
                id,
                title: id.replaceAll("-", " ").replace(/\b\w/g, (ch) => ch.toUpperCase()),
                instructorName: "Academy Live Instructor",
                progress: 10,
                nextLesson: "1.1 Course Overview & Setup",
              }));
            return [...prev, ...extras];
          });
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const avgProgress = courses.length
    ? Math.round(courses.reduce((sum, c) => sum + c.progress, 0) / courses.length)
    : 0;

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
            <span className="rounded-full border border-amber-400/40 px-3 py-1.5 text-xs text-amber-300">
              {user ? `${user.name} (${user.role})` : "Guest Student"}
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-5 py-10">
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-[#0d1422] p-5">
            <p className="text-xs text-slate-400">Enrolled Courses</p>
            <p className="mt-1 text-3xl font-bold text-amber-400">
              {courses.length}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-[#0d1422] p-5">
            <p className="text-xs text-slate-400">Average Progress</p>
            <p className="mt-1 text-3xl font-bold text-amber-400">
              {avgProgress}%
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-[#0d1422] p-5">
            <p className="text-xs text-slate-400">Learning Status</p>
            <p className="mt-1 text-3xl font-bold text-amber-400">Active</p>
          </div>
        </section>

        <section className="space-y-4">
          <h1 className="text-2xl font-bold">My Learning Dashboard</h1>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {courses.map((course) => (
              <article
                key={course.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0d1422] p-6"
              >
                <div>
                  <h2 className="text-lg font-semibold">{course.title}</h2>
                  <p className="mt-1 text-xs text-slate-400">
                    {course.instructorName}
                  </p>

                  <div className="mt-4 flex items-center justify-between text-xs text-slate-300">
                    <span>Progress</span>
                    <span className="font-semibold text-amber-400">
                      {course.progress}%
                    </span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full bg-amber-400"
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>

                  <p className="mt-4 text-xs text-slate-400">
                    Next up: <span className="text-slate-200">{course.nextLesson}</span>
                  </p>
                </div>

                <Link
                  href={`/courses/${course.id}`}
                  className="mt-6 inline-block rounded-lg bg-amber-400 px-4 py-2.5 text-center text-sm font-semibold text-black hover:bg-amber-300"
                >
                  Continue Learning
                </Link>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
