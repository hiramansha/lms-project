import type { AuthResponse, UserRole } from "../types/lms";

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export function getAuthToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("lms_token");
}

export function saveAuthSession(data: AuthResponse): void {
  if (typeof window === "undefined") return;
  localStorage.setItem("lms_token", data.token);
  localStorage.setItem("lms_user", JSON.stringify(data.user));
}

export function clearAuthSession(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem("lms_token");
  localStorage.removeItem("lms_user");
}

function getLocalUsers(): Array<{ name: string; email: string; role: UserRole }> {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem("lms_demo_users") || "[]");
  } catch {
    return [];
  }
}

export async function loginUser(
  email: string,
  password: string
): Promise<AuthResponse> {
  try {
    const res = await fetch(`${API_BASE_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Login failed");
    return data;
  } catch {
    const users = getLocalUsers();
    const found = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );
    return {
      token: "demo-token",
      user: {
        id: "demo-user",
        name: found?.name || email.split("@")[0] || "Student",
        email,
        role: found?.role || "student",
      },
      message: "Logged in (frontend demo mode)",
    };
  }
}

export async function registerUser(payload: {
  name: string;
  email: string;
  password: string;
  role: UserRole;
}): Promise<AuthResponse> {
  try {
    const res = await fetch(`${API_BASE_URL}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Registration failed");
    return data;
  } catch {
    const users = getLocalUsers();
    const updated = [
      ...users.filter(
        (u) => u.email.toLowerCase() !== payload.email.toLowerCase()
      ),
      { name: payload.name, email: payload.email, role: payload.role },
    ];
    if (typeof window !== "undefined") {
      localStorage.setItem("lms_demo_users", JSON.stringify(updated));
    }
    return {
      token: "demo-token",
      user: {
        id: "demo-user",
        name: payload.name,
        email: payload.email,
        role: payload.role,
      },
      message: "Account created (frontend demo mode)",
    };
  }
}
