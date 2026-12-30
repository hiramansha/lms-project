export type Role = "student" | "instructor" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  videoUrl: string;
  locked?: boolean;
}

export interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface Quiz {
  id: string;
  title: string;
  passingScore: number;
  questions: {
    id: string;
    prompt: string;
    options: string[];
    correctIndex: number;
  }[];
}

export interface Course {
  id: string;
  title: string;
  track: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  instructorName: string;
  modules: Module[];
  quizzes: Quiz[];
}
