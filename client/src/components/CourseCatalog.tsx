"use client";
import type { Course } from "@/types/lms";

export default function CourseCatalog({
  courses,
  enrolledIds,
  onEnroll,
  onOpenCourse,
}: {
  courses: Course[];
  enrolledIds: string[];
  onEnroll: (courseId: string) => void;
  onOpenCourse: (courseId: string) => void;
}) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {courses.map((course) => {
        const isEnrolled = enrolledIds.includes(course.id);
        const totalLessons = course.modules.reduce((sum, m) => sum + m.lessons.length, 0);
        return (
          <div
            key={course.id}
            className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#191715] p-5"
          >
            <div>
              <span className="rounded bg-amber-500/15 px-2 py-0.5 text-[11px] font-medium text-amber-300">
                {course.level}
              </span>
              <h3 className="mt-3 text-base font-semibold text-[#f3efe8]">{course.title}</h3>
              <p className="mt-1 text-xs text-white/60">
                {course.instructorName} · {totalLessons} lessons
              </p>
            </div>

            <div className="mt-5 flex gap-2">
              {isEnrolled ? (
                <button
                  onClick={() => onOpenCourse(course.id)}
                  className="flex-1 rounded-lg bg-amber-400 py-2 text-xs font-semibold text-black"
                >
                  Continue Learning
                </button>
              ) : (
                <button
                  onClick={() => onEnroll(course.id)}
                  className="flex-1 rounded-lg border border-amber-400/50 py-2 text-xs font-semibold text-amber-300 hover:bg-amber-400 hover:text-black"
                >
                  Enroll Now
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
