"use client";

import Link from "next/link";
import { useState } from "react";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"student" | "instructor">("student");

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
    const res = await fetch(`${apiUrl}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password, role }),
    });

    const data = await res.json();
    if (!res.ok) {
      alert(data.message || "Registration failed");
      return;
    }

    localStorage.setItem("lms_token", data.token);
    localStorage.setItem("lms_user", JSON.stringify(data.user));
    window.location.href = "/";
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#070b14] px-5 text-white">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-[#0d1422] p-8 shadow-2xl">
        <Link href="/" className="text-2xl font-bold">
          Learn<span className="text-amber-400">Hub</span>
        </Link>

        <h1 className="mt-6 text-3xl font-bold">Create Account</h1>
        <p className="mt-2 text-sm text-slate-400">
          Join as a student or instructor to start.
        </p>

        <form onSubmit={handleRegister} className="mt-6 space-y-4">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full Name"
            className="w-full rounded-lg border border-slate-700 bg-[#070b14] p-3 outline-none focus:border-amber-400"
            required
          />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email Address"
            className="w-full rounded-lg border border-slate-700 bg-[#070b14] p-3 outline-none focus:border-amber-400"
            required
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="w-full rounded-lg border border-slate-700 bg-[#070b14] p-3 outline-none focus:border-amber-400"
            required
          />
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as "student" | "instructor")}
            className="w-full rounded-lg border border-slate-700 bg-[#070b14] p-3 outline-none focus:border-amber-400"
          >
            <option value="student">Student</option>
            <option value="instructor">Instructor</option>
          </select>
          <button
            type="submit"
            className="w-full rounded-lg bg-amber-400 py-3 font-semibold text-black hover:bg-amber-300"
          >
            Sign Up
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-400">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-amber-400">
            Login
          </Link>
        </p>

        <Link href="/" className="mt-6 block text-center text-xs text-slate-500">
          ← Back to Home
        </Link>
      </div>
    </main>
  );
}
