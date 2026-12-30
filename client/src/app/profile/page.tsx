"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function ProfilePage() {
  const [name, setName] = useState("Student");
  const [email, setEmail] = useState("student@example.com");
  const [avatar, setAvatar] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [savedMsg, setSavedMsg] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem("lms_user");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.name) setName(parsed.name);
        if (parsed.email) setEmail(parsed.email);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    try {
      localStorage.setItem(
        "lms_user",
        JSON.stringify({ name: name.trim(), email: email.trim(), role: "student" })
      );
    } catch {
      // ignore storage errors
    }
    setNewPassword("");
    setSavedMsg("Profile updated locally ✓");
  }

  return (
    <div className="min-h-screen bg-[#070b14] text-white">
      <header className="border-b border-slate-800 bg-[#0d1422]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Link href="/" className="text-xl font-bold">
            Learn<span className="text-amber-400">Hub</span>
          </Link>
          <div className="flex gap-3 text-xs">
            <Link href="/dashboard" className="rounded-lg border border-slate-700 px-3 py-1.5 hover:border-amber-400">
              Dashboard
            </Link>
            <Link href="/admin" className="rounded-lg border border-slate-700 px-3 py-1.5 hover:border-amber-400">
              Admin
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-5 py-10">
        <form
          onSubmit={handleSave}
          className="space-y-4 rounded-2xl border border-slate-800 bg-[#0d1422] p-6"
        >
          <h1 className="text-2xl font-bold text-amber-400">Profile Settings</h1>
          <p className="text-xs text-slate-400">
            Update your name, email, avatar URL, or password.
          </p>

          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full Name"
            className="w-full rounded-lg border border-slate-700 bg-[#070b14] p-3 text-sm outline-none focus:border-amber-400"
            required
          />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="w-full rounded-lg border border-slate-700 bg-[#070b14] p-3 text-sm outline-none focus:border-amber-400"
            required
          />
          <input
            type="url"
            value={avatar}
            onChange={(e) => setAvatar(e.target.value)}
            placeholder="Avatar image URL (optional)"
            className="w-full rounded-lg border border-slate-700 bg-[#070b14] p-3 text-sm outline-none focus:border-amber-400"
          />
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="New Password (optional)"
            className="w-full rounded-lg border border-slate-700 bg-[#070b14] p-3 text-sm outline-none focus:border-amber-400"
          />

          {savedMsg && <p className="text-xs text-amber-300">{savedMsg}</p>}

          <button
            type="submit"
            className="w-full rounded-lg bg-amber-400 py-3 text-sm font-semibold text-black hover:bg-amber-300"
          >
            Save Changes
          </button>
        </form>
      </main>
    </div>
  );
}
