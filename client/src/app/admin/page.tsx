"use client";

import Link from "next/link";
import { useState } from "react";

interface ManagedCourse {
  id: string;
  title: string;
  instructor: string;
  status: "Published" | "Pending Review";
}

interface ManagedUser {
  id: string;
  name: string;
  email: string;
  role: "student" | "instructor" | "admin";
}

const INITIAL_COURSES: ManagedCourse[] = [
  {
    id: "ui-ux-systems",
    title: "UI/UX Design Systems & Prototyping",
    instructor: "Prof. Nicole Chen",
    status: "Published",
  },
  {
    id: "fullstack-nextjs",
    title: "Full-Stack Next.js, Node & MongoDB",
    instructor: "Tariq Mahmood",
    status: "Pending Review",
  },
];

const INITIAL_USERS: ManagedUser[] = [
  { id: "u1", name: "Hira Mansha", email: "hira@example.com", role: "admin" },
  { id: "u2", name: "Tariq Mahmood", email: "tariq@example.com", role: "instructor" },
  { id: "u3", name: "Amina Khan", email: "amina@example.com", role: "student" },
];

export default function AdminPage() {
  const [courses, setCourses] = useState<ManagedCourse[]>(INITIAL_COURSES);
  const [users] = useState<ManagedUser[]>(INITIAL_USERS);

  function toggleCourseStatus(courseId: string) {
    setCourses((prev) =>
      prev.map((c) =>
        c.id === courseId
          ? { ...c, status: c.status === "Published" ? "Pending Review" : "Published" }
          : c
      )
    );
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
              href="/instructor"
              className="rounded-lg border border-slate-700 px-3.5 py-2 text-xs hover:border-amber-400"
            >
              Instructor Studio
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-5 py-10">
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-[#0d1422] p-5">
            <p className="text-xs text-slate-400">Total Users</p>
            <p className="mt-1 text-3xl font-bold text-amber-400">{users.length}</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-[#0d1422] p-5">
            <p className="text-xs text-slate-400">Total Courses</p>
            <p className="mt-1 text-3xl font-bold text-amber-400">{courses.length}</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-[#0d1422] p-5">
            <p className="text-xs text-slate-400">Published Courses</p>
            <p className="mt-1 text-3xl font-bold text-amber-400">
              {courses.filter((c) => c.status === "Published").length}
            </p>
          </div>
        </section>

        <section className="space-y-4">
          <h1 className="text-2xl font-bold">Course Moderation</h1>
          <div className="space-y-3">
            {courses.map((course) => (
              <div
                key={course.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-[#0d1422] p-5"
              >
                <div>
                  <h2 className="font-semibold">{course.title}</h2>
                  <p className="text-xs text-slate-400">
                    Instructor: {course.instructor} · Status:{" "}
                    <span className="text-amber-300">{course.status}</span>
                  </p>
                </div>
                <button
                  onClick={() => toggleCourseStatus(course.id)}
                  className="rounded-lg bg-amber-400 px-4 py-2 text-xs font-semibold text-black hover:bg-amber-300"
                >
                  {course.status === "Published" ? "Move to Review" : "Approve & Publish"}
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Users Directory</h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-[#0d1422]">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-800 text-xs text-slate-400">
                <tr>
                  <th className="px-5 py-3">Name</th>
                  <th className="px-5 py-3">Email</th>
                  <th className="px-5 py-3">Role</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id} className="border-b border-slate-800/60 last:border-0">
                    <td className="px-5 py-3 font-medium">{u.name}</td>
                    <td className="px-5 py-3 text-slate-300">{u.email}</td>
                    <td className="px-5 py-3 text-amber-300">{u.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
