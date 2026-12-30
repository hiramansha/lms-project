"use client";
import type { Course } from "@/types/lms";

export default function StudentDashboard({
  courses,
  completedIds,
  onOpenCourse,
}: {
  courses: Course[];
  completedIds: string[];
  onOpenCourse: (courseId: string) => void;
}) {
  const totalLessons = courses.flatMap((c) => c.modules.flatMap((m) => m.lessons));
  const doneCount = totalLessons.filter((l) => completedIds.includes(l.id)).length;
  const overallPct = totalLessons.length ? Math.round((doneCount / totalLessons.length) * 100) : 0;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-white/10 bg-[#191715] p-4">
          <p className="text-xs text-white/60">Enrolled Courses</p>
          <p className="mt-1 text-2xl font-bold text-amber-300">{courses.length}</p>
        </div>
        <div className="rounded-xl border border-white/10 bg-[#191715] p-4">
          <p className="text-xs text-white/60">Completed Lessons</p>
          <p className="mt-1 text-2xl font-bold text-amber-300">{doneCount}</p>
        </div>
        <div className="rounded-xl border border-white/10 bg-[#191715] p-4">
          <p className="text-xs text-white/60">Overall Completion</p>
          <p className="mt-1 text-2xl font-bold text-amber-300">{overallPct}%</p>
        </div>
      </div>

      <div className="space-y-3">
        {courses.map((course) => (
          <div
            key={course.id}
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#191715] p-4"
          >
            <div>
              <h4 className="font-semibold text-[#f3efe8]">{course.title}</h4>
              <p className="text-xs text-white/60">{course.track}</p>
            </div>
            <button
              onClick={() => onOpenCourse(course.id)}
              className="rounded-lg bg-amber-400 px-4 py-2 text-xs font-semibold text-black"
            >
              Open Player
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
