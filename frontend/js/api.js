const API_BASE = "https://lendly-hmfn.onrender.com/api";

export function getSession() {
  return {
    token: localStorage.getItem("lendly_token") || "",
    userId: localStorage.getItem("lendly_user_id") || "",
    username: localStorage.getItem("lendly_username") || ""
  };
}

export function setSession({ token, userId, username }) {
  if (token !== undefined) localStorage.setItem("lendly_token", token);
  if (userId !== undefined) localStorage.setItem("lendly_user_id", userId);
  if (username !== undefined) localStorage.setItem("lendly_username", username);
}

export function clearSession() {
  localStorage.removeItem("lendly_token");
  localStorage.removeItem("lendly_user_id");
  localStorage.removeItem("lendly_username");
}

export async function apiFetch(path, options = {}) {
  const { token, userId } = getSession();
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {})
  };

  if (token) headers.Authorization = `Bearer ${token}`;
  if (userId && !headers["x-user-id"]) headers["x-user-id"] = userId;

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers
  });

  const text = await res.text();
  let data = {};
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    data = { message: text || "Unexpected server response" };
  }

  if (!res.ok) {
    throw new Error(data.message || `Request failed (${res.status})`);
  }
  return data;
}