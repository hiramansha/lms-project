"use client";
import { useState } from "react";
import type { Course } from "@/types/lms";

export default function InstructorBuilder({
  onCreateCourse,
}: {
  onCreateCourse: (course: Course) => void;
}) {
  const [title, setTitle] = useState("");
  const [moduleTitle, setModuleTitle] = useState("Module 1: Core Foundations");
  const [lessonTitle, setLessonTitle] = useState("");
  const [videoUrl, setVideoUrl] = useState(
    "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !lessonTitle.trim()) return;

    const newCourse: Course = {
      id: `course-${Date.now()}`,
      title: title.trim(),
      track: "FULL-STACK & PRODUCT ENGINEERING",
      level: "Intermediate",
      instructorName: "Instructor Studio",
      modules: [
        {
          id: `mod-${Date.now()}`,
          title: moduleTitle.trim() || "Module 1",
          lessons: [
            {
              id: `les-${Date.now()}`,
              title: lessonTitle.trim(),
              duration: "14:00",
              videoUrl: videoUrl.trim(),
            },
          ],
        },
      ],
      quizzes: [],
    };

    onCreateCourse(newCourse);
    setTitle("");
    setLessonTitle("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-xl space-y-3 rounded-2xl border border-amber-500/25 bg-[#191715] p-6"
    >
      <h3 className="text-base font-semibold text-amber-300">Create New Course</h3>
      <input
        required
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Course title (e.g., Next.js & TypeScript Mastery)"
        className="w-full rounded-lg border border-white/10 bg-[#121110] px-3 py-2 text-sm outline-none focus:border-amber-400"
      />
      <input
        value={moduleTitle}
        onChange={(e) => setModuleTitle(e.target.value)}
        placeholder="First module title"
        className="w-full rounded-lg border border-white/10 bg-[#121110] px-3 py-2 text-sm outline-none focus:border-amber-400"
      />
      <input
        required
        value={lessonTitle}
        onChange={(e) => setLessonTitle(e.target.value)}
        placeholder="First lesson title"
        className="w-full rounded-lg border border-white/10 bg-[#121110] px-3 py-2 text-sm outline-none focus:border-amber-400"
      />
      <input
        required
        value={videoUrl}
        onChange={(e) => setVideoUrl(e.target.value)}
        placeholder="MP4 / HLS video URL"
        className="w-full rounded-lg border border-white/10 bg-[#121110] px-3 py-2 text-sm outline-none focus:border-amber-400"
      />
      <button className="rounded-lg bg-amber-400 px-5 py-2.5 text-sm font-semibold text-black">
        Publish Course
      </button>
    </form>
  );
}
