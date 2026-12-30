
"use client";

import Link from "next/link";

const courses = [
  {
    title: "Full Stack Web Development",
    category: "Development",
    lessons: "24 Lessons",
    duration: "12 Hours",
    level: "Beginner",
    color: "from-blue-600 to-indigo-700",
    icon: "💻",
  },
  {
    title: "UI/UX Design Masterclass",
    category: "Design",
    lessons: "18 Lessons",
    duration: "8 Hours",
    level: "Intermediate",
    color: "from-purple-600 to-pink-700",
    icon: "🎨",
  },
  {
    title: "Database Management",
    category: "Programming",
    lessons: "20 Lessons",
    duration: "10 Hours",
    level: "Beginner",
    color: "from-emerald-600 to-teal-700",
    icon: "🗄️",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#070b14] text-white">

      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-slate-800 bg-[#080d17]/95">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <Link href="/" className="text-2xl font-bold">
            Learn<span className="text-blue-500">Hub</span>
          </Link>

          <nav className="hidden gap-8 text-sm text-slate-300 md:flex">
            <Link href="/">Home</Link>
            <Link href="#courses">Courses</Link>
            <Link href="#about">About</Link>
            <Link href="#contact">Contact</Link>
          </nav>

          <div className="flex gap-3">
            <Link href="/login"
              className="rounded-lg border border-slate-600 px-4 py-2 text-sm">
              Login
            </Link>

            <Link href="/register"
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold hover:bg-blue-500">
              Sign Up
            </Link>
          </div>

        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2">

        <div>
          <p className="mb-5 text-sm font-semibold uppercase tracking-widest text-blue-400">
            Welcome to LearnHub LMS
          </p>

          <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">
            Learn New Skills.
            <span className="block text-blue-500">
              Build Your Future.
            </span>
          </h1>

          <p className="mt-6 max-w-lg leading-7 text-slate-400">
            Discover professional courses, learn from expert instructors
            and improve your skills through an interactive learning platform.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="#courses"
              className="rounded-lg bg-blue-600 px-7 py-3 font-semibold hover:bg-blue-500">
              Explore Courses →
            </Link>

            <Link href="/register"
              className="rounded-lg border border-slate-600 px-7 py-3 font-semibold hover:bg-slate-800">
              Get Started
            </Link>
          </div>

          <div className="mt-12 flex gap-10">
            <div>
              <h3 className="text-2xl font-bold">20+</h3>
              <p className="text-sm text-slate-400">Courses</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold">500+</h3>
              <p className="text-sm text-slate-400">Students</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold">15+</h3>
              <p className="text-sm text-slate-400">Instructors</p>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-700 bg-gradient-to-br from-blue-950 via-slate-900 to-purple-950 p-10 shadow-2xl">
          <div className="rounded-2xl border border-slate-700 bg-[#0b1220] p-7">
            <p className="text-sm text-blue-400">YOUR LEARNING JOURNEY</p>
            <h2 className="mt-4 text-3xl font-bold">
              Start Learning Today
            </h2>

            <div className="mt-8 space-y-5">
              {["Web Development", "UI/UX Design", "Database Skills"].map((item, i) => (
                <div key={item} className="rounded-xl bg-slate-800 p-4">
                  <div className="flex justify-between text-sm">
                    <span>{item}</span>
                    <span className="text-blue-400">{[85, 65, 45][i]}%</span>
                  </div>
                  <div className="mt-3 h-2 rounded-full bg-slate-700">
                    <div
                      className="h-2 rounded-full bg-blue-500"
                      style={{ width: `${[85, 65, 45][i]}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </section>

      {/* Courses */}
      <section id="courses" className="mx-auto max-w-7xl px-6 py-20">

        <div className="mb-12 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
            Our Courses
          </p>

          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Explore Popular Courses
          </h2>

          <p className="mt-4 text-slate-400">
            Choose your course and start your learning journey.
          </p>
        </div>

        <div className="grid gap-7 md:grid-cols-3">
          {courses.map((course) => (
            <div key={course.title}
              className="overflow-hidden rounded-2xl border border-slate-800 bg-[#0d1422] transition hover:-translate-y-1 hover:border-blue-500">

              <div className={`flex h-48 items-center justify-center bg-gradient-to-br ${course.color}`}>
                <span className="text-7xl">{course.icon}</span>
              </div>

              <div className="p-6">
                <span className="text-xs font-semibold text-blue-400">
                  {course.category}
                </span>

                <h3 className="mt-3 text-xl font-bold">
                  {course.title}
                </h3>

                <div className="mt-5 flex justify-between text-xs text-slate-400">
                  <span>{course.lessons}</span>
                  <span>{course.duration}</span>
                </div>

                <p className="mt-3 text-sm text-slate-400">
                  Level: {course.level}
                </p>

                <Link href="/course"
                  className="mt-6 block rounded-lg bg-blue-600 py-3 text-center text-sm font-semibold hover:bg-blue-500">
                  View Course →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="border-y border-slate-800 bg-[#0b1220] px-6 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold">About LearnHub</h2>
          <p className="mt-5 leading-8 text-slate-400">
            LearnHub is an online Learning Management System where
            students can access courses, watch lessons, track progress
            and communicate with instructors through discussions.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="px-6 py-10 text-center">
        <h2 className="text-xl font-bold">
          Learn<span className="text-blue-500">Hub</span>
        </h2>
        <p className="mt-3 text-sm text-slate-500">
          Learn Today. Lead Tomorrow.
        </p>
        <p className="mt-6 text-xs text-slate-600">
          © 2026 LearnHub LMS. All Rights Reserved.
        </p>
      </footer>

    </main>
  );
}
