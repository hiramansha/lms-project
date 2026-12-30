"use client";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import type { Role } from "@/types/lms";

export default function AuthModal({ onClose }: { onClose: () => void }) {
  const { login, register } = useAuth();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<Role>("student");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (mode === "login") {
        await login(email, password);
      } else {
        await register(name, email, password, role);
      }
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Auth failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
      <div className="w-full max-w-md rounded-2xl border border-amber-500/30 bg-[#191715] p-6 text-[#f3efe8]">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-amber-300">
            {mode === "login" ? "Sign In to Academy Live" : "Create Account"}
          </h2>
          <button onClick={onClose} className="text-sm text-white/60 hover:text-white">✕</button>
        </div>

        <form onSubmit={submit} className="space-y-3">
          {mode === "register" && (
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full name"
              className="w-full rounded-lg border border-white/10 bg-[#121110] px-3 py-2 text-sm outline-none focus:border-amber-400"
            />
          )}
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address"
            className="w-full rounded-lg border border-white/10 bg-[#121110] px-3 py-2 text-sm outline-none focus:border-amber-400"
          />
          <input
            required
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="w-full rounded-lg border border-white/10 bg-[#121110] px-3 py-2 text-sm outline-none focus:border-amber-400"
          />
          {mode === "register" && (
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as Role)}
              className="w-full rounded-lg border border-white/10 bg-[#121110] px-3 py-2 text-sm outline-none focus:border-amber-400"
            >
              <option value="student">Student</option>
              <option value="instructor">Instructor</option>
            </select>
          )}
          {error && <p className="text-xs text-rose-400">{error}</p>}
          <button
            disabled={loading}
            className="w-full rounded-lg bg-amber-400 py-2.5 text-sm font-semibold text-black disabled:opacity-50"
          >
            {loading ? "Please wait..." : mode === "login" ? "Login" : "Register"}
          </button>
        </form>

        <button
          onClick={() => setMode(mode === "login" ? "register" : "login")}
          className="mt-4 text-xs text-amber-300 hover:underline"
        >
          {mode === "login" ? "Need an account? Register" : "Already have an account? Login"}
        </button>
      </div>
    </div>
  );
}
