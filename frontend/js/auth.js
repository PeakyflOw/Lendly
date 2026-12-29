import { apiFetch, getSession, setSession, clearSession } from "./api.js";

const banner = document.getElementById("banner");
const manualUserId = document.getElementById("manual-user-id");
manualUserId.value = getSession().userId;

function showBanner(msg, isError = false) {
  banner.textContent = msg;
  banner.className = `banner show ${isError ? "error" : ""}`;
}

document.getElementById("login-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const fd = new FormData(e.target);
  try {
    const data = await apiFetch("/auth/login", {
      method: "POST",
      body: JSON.stringify(Object.fromEntries(fd.entries()))
    });
    const user = data.user || data.data?.user || {};
    setSession({
      token: data.token || data.accessToken || "",
      userId: user._id || user.id || data.userId || "",
      username: user.username || ""
    });
    manualUserId.value = getSession().userId;
    showBanner(`Signed in as ${user.username || fd.get("email")}.`);
  } catch (err) {
    showBanner(err.message, true);
  }
});

document.getElementById("register-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const fd = new FormData(e.target);
  try {
    const data = await apiFetch("/users", {
      method: "POST",
      body: JSON.stringify(Object.fromEntries(fd.entries()))
    });
    const user = data.user || {};
    setSession({
      userId: user._id || user.id || "",
      username: user.username || ""
    });
    showBanner("Account created. Now log in to store your JWT token.");
  } catch (err) {
    showBanner(err.message, true);
  }
});

document.getElementById("save-session").addEventListener("click", () => {
  setSession({ userId: manualUserId.value.trim() });
  showBanner("Saved fallback User ID.");
});

document.getElementById("clear-session").addEventListener("click", () => {
  clearSession();
  manualUserId.value = "";
  showBanner("Session cleared.");
});