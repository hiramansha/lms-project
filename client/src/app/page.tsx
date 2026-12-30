"use client";

import Link from "next/link";
import { useState } from "react";

interface CourseItem {
  id: string;
  title: string;
  level: string;
  lessons: number;
  price: string;
  tag: string;
}

const COURSES: CourseItem[] = [
  {
    id: "mern-lms-ts",
    title: "Industrial MERN Stack LMS with Next.js & TypeScript",
    level: "Advanced",
    lessons: 48,
    price: "$79",
    tag: "Bestseller",
  },
  {
    id: "ui-ux-systems",
    title: "UI/UX Design Systems & Prototyping",
    level: "Intermediate",
    lessons: 24,
    price: "$49",
    tag: "Popular",
  },
  {
    id: "fullstack-nextjs",
    title: "Full-Stack Next.js, Node & MongoDB",
    level: "Beginner",
    lessons: 36,
    price: "Free",
    tag: "New",
  },
];

const FAQS = [
  {
    q: "How does course activation & access work?",
    a: "After registration and OTP verification, enrolled students unlock lessons, Q&A discussions, and progress tracking.",
  },
  {
    q: "Can admins update banners, FAQs, and categories?",
    a: "Yes, the Admin Dashboard includes sections for course moderation, users directory, and platform settings.",
  },
];

export default function HomePage() {
  const [dark, setDark] = useState(true);
  const [query, setQuery] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const filtered = COURSES.filter((c) =>
    c.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      className={
        dark
          ? "min-h-screen bg-[#070b14] text-white"
          : "min-h-screen bg-slate-50 text-slate-900"
      }
    >
      <header
        className={
          dark
            ? "border-b border-slate-800 bg-[#0d1422]"
            : "border-b border-slate-200 bg-white"
        }
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Link href="/" className="text-xl font-bold">
            Learn<span className="text-amber-400">Hub</span>
          </Link>

          <nav className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
            <Link href="/dashboard" className="rounded-lg px-3 py-1.5 hover:text-amber-400">
              Dashboard
            </Link>
            <Link href="/instructor" className="rounded-lg px-3 py-1.5 hover:text-amber-400">
              Instructor
            </Link>
            <Link href="/admin" className="rounded-lg px-3 py-1.5 hover:text-amber-400">
              Admin
            </Link>
            <button
              onClick={() => setDark((d) => !d)}
              className="rounded-lg border border-amber-400/50 px-3 py-1.5 text-amber-300"
            >
              {dark ? "Light" : "Dark"}
            </button>
            <Link
              href="/login"
              className="rounded-lg bg-amber-400 px-3.5 py-1.5 font-semibold text-black"
            >
              Login
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-14 px-5 py-12">
        <section className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <span className="inline-block rounded-full border border-amber-400/40 bg-amber-400/10 px-3 py-1 text-xs text-amber-300">
              Becodemy LMS Style · Next.js & TypeScript
            </span>
            <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
              Improve Your Online Learning Experience Better Instantly
            </h1>
            <p className={dark ? "text-slate-400" : "text-slate-600"}>
              Structured courses, OTP-ready accounts, video lessons, Q&amp;A threads, and role-based dashboards.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/register"
                className="rounded-xl bg-amber-400 px-5 py-3 text-sm font-semibold text-black hover:bg-amber-300"
              >
                Create Account
              </Link>
              <Link
                href="/courses/mern-lms-ts"
                className="rounded-xl border border-slate-700 px-5 py-3 text-sm font-semibold hover:border-amber-400"
              >
                Open Course Player
              </Link>
            </div>
          </div>

          <div
            className={`rounded-3xl border p-6 lg:col-span-5 ${
              dark ? "border-slate-800 bg-[#0d1422]" : "border-slate-200 bg-white"
            }`}
          >
            <p className="text-xs uppercase tracking-wider text-amber-400">
              Platform Snapshot
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3 text-center">
              <div className="rounded-2xl border border-slate-800 p-4">
                <p className="text-2xl font-bold text-amber-400">12+</p>
                <p className="text-xs text-slate-400">Modules</p>
              </div>
              <div className="rounded-2xl border border-slate-800 p-4">
                <p className="text-2xl font-bold text-amber-400">OTP</p>
                <p className="text-xs text-slate-400">Auth Flow</p>
              </div>
              <div className="rounded-2xl border border-slate-800 p-4">
                <p className="text-2xl font-bold text-amber-400">Q&amp;A</p>
                <p className="text-xs text-slate-400">Discussions</p>
              </div>
              <div className="rounded-2xl border border-slate-800 p-4">
                <p className="text-2xl font-bold text-amber-400">RBAC</p>
                <p className="text-xs text-slate-400">Admin &amp; Studio</p>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl font-bold">Popular Courses</h2>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search courses..."
              className="w-full max-w-xs rounded-xl border border-slate-700 bg-[#0d1422] px-4 py-2 text-sm text-white outline-none focus:border-amber-400"
            />
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {filtered.map((course) => (
              <article
                key={course.id}
                className={`flex flex-col justify-between rounded-2xl border p-6 ${
                  dark ? "border-slate-800 bg-[#0d1422]" : "border-slate-200 bg-white"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="rounded bg-amber-400/15 px-2.5 py-0.5 text-amber-300">
                      {course.tag}
                    </span>
                    <span className="text-slate-400">{course.level}</span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold">{course.title}</h3>
                  <p className="mt-2 text-xs text-slate-400">
                    {course.lessons} Lessons
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between">
                  <span className="text-lg font-bold text-amber-400">
                    {course.price}
                  </span>
                  <Link
                    href={`/courses/${course.id}`}
                    className="rounded-lg bg-amber-400 px-4 py-2 text-xs font-semibold text-black hover:bg-amber-300"
                  >
                    View Course
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-bold">Frequently Asked Questions</h2>
          {FAQS.map((item, idx) => (
            <div
              key={item.q}
              className={`rounded-2xl border p-4 ${
                dark ? "border-slate-800 bg-[#0d1422]" : "border-slate-200 bg-white"
              }`}
            >
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="flex w-full items-center justify-between text-left font-medium"
              >
                <span>{item.q}</span>
                <span className="text-amber-400">{openFaq === idx ? "−" : "+"}</span>
              </button>
              {openFaq === idx && (
                <p className="mt-2 text-sm text-slate-400">{item.a}</p>
              )}
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
