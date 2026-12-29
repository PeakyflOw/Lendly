import { apiFetch } from "./api.js";

const banner = document.getElementById("banner");
const listEl = document.getElementById("items-list");
const searchInput = document.getElementById("search-input");
let allItems = [];

function showBanner(msg, isError = false) {
  banner.textContent = msg;
  banner.className = `banner show ${isError ? "error" : ""}`;
}

function renderItems() {
  const q = searchInput.value.trim().toLowerCase();
  const filtered = allItems.filter((item) =>
    `${item.name} ${item.category} ${item.condition}`.toLowerCase().includes(q)
  );

  if (!filtered.length) {
    listEl.innerHTML = `<p class="muted">No items found.</p>`;
    return;
  }

  listEl.innerHTML = filtered
    .map(
      (item) => `
      <article class="card">
        <div class="row">
          <strong>${item.name}</strong>
          <span class="badge ${item.status || ""}">${item.status || "available"}</span>
        </div>
        <p class="muted">${item.category} · ${item.condition}</p>
        <label>Due Date
          <input type="date" id="due-${item._id}" ${item.status !== "available" ? "disabled" : ""} />
        </label>
        <button data-borrow="${item._id}" ${item.status !== "available" ? "disabled" : ""}>
          Request to Borrow
        </button>
      </article>
    `
    )
    .join("");
}

async function loadItems() {
  try {
    const data = await apiFetch("/items");
    allItems = data.items || data.data || (Array.isArray(data) ? data : []);
    renderItems();
  } catch (err) {
    showBanner(err.message, true);
  }
}

document.getElementById("create-item-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const payload = Object.fromEntries(new FormData(e.target).entries());
  try {
    await apiFetch("/items", { method: "POST", body: JSON.stringify(payload) });
    e.target.reset();
    showBanner("Item listed.");
    await loadItems();
  } catch (err) {
    showBanner(err.message, true);
  }
});

listEl.addEventListener("click", async (e) => {
  const itemId = e.target.dataset.borrow;
  if (!itemId) return;
  const dueDate = document.getElementById(`due-${itemId}`).value;
  if (!dueDate) return showBanner("Pick a due date first.", true);

  try {
    await apiFetch("/requests", {
      method: "POST",
      body: JSON.stringify({ itemId, dueDate })
    });
    showBanner("Borrow request submitted.");
  } catch (err) {
    showBanner(err.message, true);
  }
});

searchInput.addEventListener("input", renderItems);
loadItems();