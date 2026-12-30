"use client";

import { useState } from "react";

type Reply = { name: string; body: string; time: string };
type Question = { name: string; body: string; time: string; replies: Reply[] };

const sections = [
  { title: "Getting Started", lessons: ["Introduction to the course", "Project setup", "Understanding the dashboard"] },
  { title: "Handle Errors, user authentication", lessons: ["Error handling", "User authentication", "Authorization basics"] },
  { title: "Course model and course creation", lessons: ["Course model", "Create a course"] }
];

export default function Home() {
  const [activeLesson, setActiveLesson] = useState("Introduction to the course");
  const [question, setQuestion] = useState("");
  const [questions, setQuestions] = useState<Question[]>([
    { name: "Shahriar Sajeeb", body: "Hey! It's our first question!", time: "12 hours ago", replies: [{ name: "Instructor", body: "Hi! This is the first answer.", time: "Just now" }] },
    { name: "Shahriar Sajeeb", body: "How can I follow the course progress?", time: "12 hours ago", replies: [] },
    { name: "Shahriar Sajeeb", body: "Hello everyone!", time: "12 hours ago", replies: [] }
  ]);
  const [replyDrafts, setReplyDrafts] = useState<Record<number, string>>({});
  const [expanded, setExpanded] = useState<number[]>([0]);

  function addQuestion() {
    if (!question.trim()) return;
    setQuestions([{ name: "You", body: question.trim(), time: "Just now", replies: [] }, ...questions]);
    setQuestion("");
  }
  function addReply(index: number) {
    const body = replyDrafts[index]?.trim();
    if (!body) return;
    setQuestions(questions.map((q, i) => i === index ? { ...q, replies: [...q.replies, { name: "You", body, time: "Just now" }] } : q));
    setReplyDrafts({ ...replyDrafts, [index]: "" });
    setExpanded([...expanded, index]);
  }

  return <main className="min-h-screen">
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-slate-800 bg-[#080d17]/95 px-6 md:px-10">
      <a href="#" className="text-xl font-bold tracking-tight">Learn<span className="text-blue-400">Hub</span></a>
      <nav className="hidden gap-8 text-sm text-slate-300 md:flex"><a href="#">Home</a><a className="text-blue-400" href="#courses">Courses</a><a href="#about">About</a><a href="#faq">FAQ</a></nav>
      <div className="flex items-center gap-3"><span className="hidden text-sm text-slate-400 sm:inline">Student account</span><div className="grid h-9 w-9 place-items-center rounded-full bg-blue-500 font-bold">S</div></div>
    </header>

    <div className="mx-auto grid max-w-[1500px] gap-6 px-4 py-7 lg:grid-cols-[minmax(0,1fr)_350px] lg:px-8">
      <section>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div><p className="text-sm text-blue-400">MY LEARNING / WEB DEVELOPMENT</p><h1 className="mt-1 text-2xl font-bold md:text-3xl">Full Stack LMS Development</h1><p className="mt-2 text-sm text-slate-400">Learn by building a real-world application</p></div>
          <span className="rounded-full border border-blue-400/30 bg-blue-400/10 px-3 py-1 text-xs text-blue-300">In progress · 25%</span>
        </div>

        <div className="panel overflow-hidden">
          <div className="flex aspect-video items-center justify-center bg-gradient-to-br from-slate-900 via-[#101e38] to-black">
            <div className="text-center"><div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-blue-500 text-2xl shadow-lg shadow-blue-500/30">▶</div><p className="font-semibold">Course video player</p><p className="mt-1 text-xs text-slate-400">Selected lesson: {activeLesson}</p><p className="mt-3 text-xs text-slate-500">Connect your video URL to enable playback</p></div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 p-4"><div><p className="text-xs text-slate-500">NOW PLAYING</p><h2 className="mt-1 font-semibold">{activeLesson}</h2></div><div className="flex gap-2"><button className="rounded-lg border border-slate-700 px-4 py-2 text-sm">Previous</button><button className="blue rounded-lg px-4 py-2 text-sm font-semibold">Next lesson →</button></div></div>
        </div>

        <section className="mt-7">
          <div className="mb-4"><h2 className="text-xl font-bold">Questions & Discussions</h2><p className="mt-1 text-sm text-slate-400">Ask questions and learn together with the community.</p></div>
          <div className="panel p-4">
            <div className="flex items-start gap-3"><div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-indigo-500 font-bold">S</div><textarea value={question} onChange={e => setQuestion(e.target.value)} placeholder="Write your question..." className="min-h-24 w-full resize-y rounded-lg border border-slate-700 bg-[#070b13] p-3 text-sm outline-none focus:border-blue-400" /></div>
            <div className="mt-3 flex justify-end"><button onClick={addQuestion} className="blue rounded-full px-6 py-2 text-sm font-semibold hover:bg-blue-400">Submit question</button></div>
          </div>

          <div className="mt-5 space-y-4">
            {questions.map((q, i) => <article key={`${q.name}-${i}`} className="panel p-4">
              <div className="flex gap-3"><div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-slate-700 font-bold">{q.name[0]}</div><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><strong className="text-sm">{q.name}</strong><span className="text-xs text-slate-500">{q.time}</span></div><p className="mt-1 text-sm text-slate-200">{q.body}</p>
                <button onClick={() => setExpanded(expanded.includes(i) ? expanded.filter(x => x !== i) : [...expanded, i])} className="mt-3 text-xs text-blue-400">{expanded.includes(i) ? "Hide" : "View"} replies · {q.replies.length}</button>
                {expanded.includes(i) && <div className="mt-3 space-y-3 border-l border-slate-700 pl-4">{q.replies.map((r, ri) => <div key={ri}><div className="flex gap-2 text-xs"><strong>{r.name}</strong><span className="text-slate-500">{r.time}</span></div><p className="mt-1 text-sm text-slate-300">{r.body}</p></div>)}</div>}
                <div className="mt-3 flex gap-2"><input value={replyDrafts[i] || ""} onChange={e => setReplyDrafts({ ...replyDrafts, [i]: e.target.value })} placeholder="Write a reply..." className="min-w-0 flex-1 border-b border-slate-700 bg-transparent px-1 py-2 text-sm outline-none focus:border-blue-400"/><button onClick={() => addReply(i)} className="text-sm font-semibold text-blue-400">Reply</button></div>
              </div></div>
            </article>)}
          </div>
        </section>
      </section>

      <aside id="courses" className="h-fit panel p-4 lg:sticky lg:top-20">
        <div className="mb-4 flex items-center justify-between"><div><h2 className="font-bold">Course content</h2><p className="mt-1 text-xs text-slate-400">3 sections · 8 lessons</p></div><span className="text-xs text-blue-300">25% complete</span></div>
        <div className="mb-4 h-1.5 overflow-hidden rounded-full bg-slate-800"><div className="h-full w-1/4 rounded-full bg-blue-500"/></div>
        {sections.map((section, si) => <div key={section.title} className="border-t border-slate-800 py-3"><h3 className="mb-2 text-sm font-semibold">{section.title}</h3><div className="space-y-1">{section.lessons.map((lesson, li) => <button key={lesson} onClick={() => setActiveLesson(lesson)} className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm ${activeLesson === lesson ? "bg-blue-500/15 text-blue-300" : "text-slate-400 hover:bg-slate-800 hover:text-white"}`}><span className="text-xs">{activeLesson === lesson ? "▶" : "○"}</span><span className="flex-1">{lesson}</span><span className="text-[10px] text-slate-500">{si + li + 4}:20</span></button>)}</div></div>)}
      </aside>
    </div>
    <footer className="border-t border-slate-800 px-6 py-6 text-center text-xs text-slate-500">© 2026 LearnHub LMS · Built with Next.js and TypeScript</footer>
  </main>;
}
