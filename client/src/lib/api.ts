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

export async function apiRequest<T = unknown>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getAuthToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string> | undefined),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error((data as { message?: string }).message || "Request failed");
  }
  return data as T;
}

export async function loginUser(
  email: string,
  password: string
): Promise<AuthResponse> {
  try {
    return await apiRequest<AuthResponse>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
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
    return await apiRequest<AuthResponse>("/auth/register", {
      method: "POST",
      body: JSON.stringify(payload),
    });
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
