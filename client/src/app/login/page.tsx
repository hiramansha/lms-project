async function handleLogin(e: React.FormEvent) {
  e.preventDefault();
  if (!email || !password) return;

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
  const res = await fetch(`${apiUrl}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const data = await res.json();
  if (!res.ok) {
    alert(data.message || "Login failed");
    return;
  }

  localStorage.setItem("lms_token", data.token);
  localStorage.setItem("lms_user", JSON.stringify(data.user));
  window.location.href = "/";
}
