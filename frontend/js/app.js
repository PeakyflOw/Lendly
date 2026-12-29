const ZH = {"Menu": "菜单", "Browse": "浏览", "My items": "我的物品", "Requests": "借用请求", "Log out": "退出登录", "Log in": "登录", "Sign up": "注册", "+ List item": "+ 发布物品", "Need it? ": "需要？", "Borrow": "借用", " it.": "一下。", "Find what you need from your community, and lend what you're not using.": "在社区中找到你需要的东西，也把闲置物品借给别人。", "Browse items": "浏览物品", "Search everything available to borrow.": "搜索所有可借物品。", "List an item": "发布物品", "Share something you own.": "分享你的物品。", "My requests": "我的请求", "Approve, track and return loans.": "审批、跟踪和归还。", "Search items": "搜索物品", "Category": "类别", "All categories": "所有类别", "Loading items…": "正在加载…", "Search": "搜索", "Find your next borrow": "找到你要借的东西", "Search by name or pick a category.": "按名称搜索或选择类别。", "Available items": "可借物品", "Items available: {}": "可借物品：{}", "Log in to borrow": "登录后借用", "This is your item": "这是你的物品", "Return by": "归还日期", "Request to borrow": "发送借用请求", "Requested {}. Track it under Requests.": "已请求借用 {}。请在“借用请求”中查看。", "Shared by {}": "分享者：{}", "unknown": "未知", "No items match. Try another search or category.": "没有匹配的物品，请换个关键词或类别。", "Condition: {}": "成色：{}", "New": "全新", "Good": "良好", "Fair": "一般", "Poor": "较差", "Name": "名称", "Condition": "成色", "Description": "描述", "Photo": "照片", "Save item": "保存物品", "Item saved": "物品已保存", "Status: {}": "状态：{}", "available": "可借", "borrowed": "已借出", "unavailable": "不可借", "Edit": "编辑", "Delete": "删除", "Delete {}?": "删除 {}？", "You haven't shared anything yet. Add your first item above.": "你还没有分享物品，请在上方添加。", "Add something to lend, or update what you've shared.": "添加可借物品，或更新已分享的物品。", "Shared by you": "我分享的物品", "Waiting for approval": "等待批准", "Approved": "已批准", "Borrowed": "借用中", "Declined": "已拒绝", "Return awaiting confirmation": "等待确认归还", "Returned": "已归还", "Requested by {}": "申请人：{}", "From {}": "物主：{}", "Deleted item": "已删除的物品", "Overdue: {}": "已逾期：{}", "Due: {}": "应还日期：{}", "Approve": "批准", "Decline": "拒绝", "Mark as returned": "标记为已归还", "Confirm return": "确认归还", "Nothing here yet.": "暂无内容。", "Approve, return and confirm loans.": "审批、归还和确认借用。", "Others want to borrow": "别人想借的", "You asked to borrow": "我想借的", "Username": "用户名", "Email": "邮箱", "Password": "密码", "Preferred language": "首选语言", "Create account": "创建账户", "Create your account": "创建账户", "Welcome back": "欢迎回来", "Start lending and borrowing.": "开始借出和借用。", "Log in to borrow and lend.": "登录后即可借用和出借。", "Invalid email or password": "邮箱或密码错误", "Email already registered": "该邮箱已注册", "Request failed": "请求失败", "Can't reach the server. Check that the backend is running.": "无法连接服务器，请确认后端已启动。", "Dark mode": "深色模式", "Light mode": "浅色模式", "This item is not available": "该物品不可借", "You already have an active request for this item": "你已请求过该物品"};
const me0 = JSON.parse(localStorage.getItem("user") || "null");
const lang = localStorage.getItem("lang") || me0?.preferredLanguage || "en";
const t = (s, v = "") => ((lang === "zh" && ZH[s]) || s).replace("{}", () => v);
const root = document.documentElement;
root.lang = lang === "zh" ? "zh-CN" : "en";
root.dataset.theme = localStorage.getItem("theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
document.title = `${t({ index: "Menu", browse: "Browse", login: "Log in", register: "Create account", "my-items": "My items", requests: "Requests" }[document.body.dataset.page])} | Lendly`;

// Shrink a photo so it stays under the server's 100 KB request limit
async function shrink(file) {
  const img = await createImageBitmap(file);
  const canvas = document.createElement("canvas");
  let size = 640, data;
  do {
    const k = Math.min(1, size / Math.max(img.width, img.height));
    canvas.width = img.width * k;
    canvas.height = img.height * k;
    canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
    data = canvas.toDataURL("image/jpeg", 0.75);
    size *= 0.8;
  } while (data.length > 80000);
  return data;
}

const page = document.body.dataset.page;
const main = document.getElementById("main");
const token = localStorage.getItem("token");
const user = JSON.parse(localStorage.getItem("user") || "null");
const me = token && user ? user : null;

// Build elements without innerHTML, so user text is never run as HTML
function h(tag, props = {}, ...kids) {
  const el = Object.assign(document.createElement(tag), props);
  el.append(...kids.filter(Boolean));
  return el;
}
const msg = h("p", { id: "msg", role: "status" });
function say(text, error) {
  msg.textContent = t(text);
  msg.className = error ? "error" : "";
}
function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  location.href = "login.html";
}
async function api(path, method = "GET", body) {
  const headers = { "Content-Type": "application/json" };
  if (me) {
    headers.Authorization = `Bearer ${token}`;
    headers["x-user-id"] = me.id; // required by the request routes
  }
  const res = await fetch(API_URL + path, { method, headers, body: body && JSON.stringify(body) })
    .catch(() => { throw new Error("Can't reach the server. Check that the backend is running."); });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && me) logout();
  if (!res.ok) throw new Error(data.errors?.map(e => e.message).join(". ") || data.message || "Request failed");
  return data;
}
async function run(button, task) {
  if (button) button.disabled = true;
  say("");
  try { await task(); }
  catch (e) { say(e.message, true); }
  finally { if (button) button.disabled = false; }
}
const btn = (text, onclick, cls = "") => h("button", { type: "button", textContent: t(text), className: cls, onclick: e => run(e.target, onclick) });
const field = (label, name, props = {}, tag = "input") => h("label", {}, t(label), h(tag, { name, required: true, ...props }));
const select = (label, name, options) => {
  const el = field(label, name, {}, "select");
  el.lastChild.append(...options.map(([value, text]) => h("option", { value, textContent: text })));
  return el;
};
function form(fields, action, onSubmit) {
  const button = h("button", { textContent: t(action) });
  const f = h("form", {}, ...fields, button);
  f.onsubmit = e => {
    e.preventDefault();
    run(button, () => onSubmit(Object.fromEntries(new FormData(f)), f));
  };
  return f;
}
const heading = (title, sub) => [h("h1", { textContent: t(title) }), h("p", { className: "sub", textContent: t(sub) }), msg];
const text = (value, cls = "meta") => h("p", { className: cls, textContent: value });

function renderNav() {
  const link = (href, label, className = "") => h("a", { href: `${href}.html`, textContent: t(label), className, ariaCurrent: page === href ? "page" : null });
  const center = [link("index", "Menu"), link("browse", "Browse"), me && link("my-items", "My items"), me && link("requests", "Requests")];
  const right = me
    ? [link("my-items", "+ List item", "outline"), h("a", { href: "#", textContent: t("Log out"), onclick: logout })]
    : [link("login", "Log in"), link("register", "Sign up", "outline")];
  document.getElementById("nav").append(h("nav", {},
    h("a", { href: "index.html", className: "logo", textContent: "Lendly" }),
    h("div", { className: "links" }, ...center.filter(Boolean)),
    h("div", { className: "actions" },
      btn(lang === "zh" ? "English" : "中文", () => { localStorage.setItem("lang", lang === "zh" ? "en" : "zh"); location.reload(); }, "alt"),
      btn(root.dataset.theme === "dark" ? "Light mode" : "Dark mode", () => {
        root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
        localStorage.setItem("theme", root.dataset.theme);
        location.reload();
      }, "alt"),
      ...right)));
}

function menu() {
  const tile = (href, title, note) => h("a", { href: `${href}.html`, className: "card tile" }, h("h2", { textContent: t(title) }), text(t(note)));
  main.append(
    h("section", { className: "hero" },
      h("h1", {}, t("Need it? "), h("span", { textContent: t("Borrow") }), t(" it.")),
      text(t("Find what you need from your community, and lend what you're not using."), "sub")),
    h("div", { className: "grid" },
      tile("browse", "Browse items", "Search everything available to borrow."),
      tile(me ? "my-items" : "login", "List an item", "Share something you own."),
      tile(me ? "requests" : "login", "My requests", "Approve, track and return loans.")));
}

function itemCard(item, ...extra) {
  return h("article", { className: "card" },
    h("div", { className: "cover" }, item.image && h("img", { src: item.image, alt: item.name }), h("span", { textContent: item.category })),
    h("h3", { textContent: item.name }),
    text(t("Condition: {}", t(item.condition))),
    h("p", { textContent: item.description }),
    ...extra);
}

async function browse() {
  const search = h("input", { type: "search", placeholder: t("Search items"), ariaLabel: t("Search items") });
  const category = h("select", { ariaLabel: t("Category") }, h("option", { value: "", textContent: t("All categories") }));
  const grid = h("div", { className: "grid" }, text(t("Loading items…")));
  const count = text("");
  const bar = h("form", { className: "searchbar" }, search, category, h("button", { textContent: t("Search") }));
  main.append(
    h("section", { className: "hero" }, h("h1", { textContent: t("Find your next borrow") }), text(t("Search by name or pick a category."), "sub"), bar),
    h("div", { className: "bar" }, h("h2", { textContent: t("Available items") }), count), msg, grid);
  const items = (await api("/items")).items.filter(i => i.status === "available");
  category.append(...[...new Set(items.map(i => i.category))].sort().map(c => h("option", { value: c, textContent: c })));

  const tomorrow = new Date(Date.now() + 864e5).toLocaleDateString("en-CA");
  const borrow = item => {
    if (!me) return h("a", { href: "login.html", className: "outline", textContent: t("Log in to borrow") });
    if (item.owner?._id === me.id) return text(t("This is your item"));
    const request = form([field("Return by", "date", { type: "date", min: tomorrow })], "Request to borrow", async ({ date }, f) => {
      await api(REQUESTS, "POST", { itemId: item._id, dueDate: new Date(`${date}T23:59`).toISOString() });
      f.replaceWith(text(t("Requested {}. Track it under Requests.", item.name)));
    });
    request.hidden = true;
    const open = btn("Borrow", () => { open.hidden = true; request.hidden = false; });
    return h("div", { className: "row" }, open, request);
  };
  const cards = items.map(item => ({ item, el: itemCard(item, text(t("Shared by {}", item.owner?.username || t("unknown"))), borrow(item)) }));
  const show = () => {
    const q = search.value.toLowerCase();
    const found = cards.filter(({ item }) => (!category.value || item.category === category.value) && `${item.name} ${item.description}`.toLowerCase().includes(q));
    count.textContent = `${found.length} ${found.length === 1 ? "item" : "items"} available`;
    grid.replaceChildren(...(found.length ? found.map(c => c.el) : [text(t("No items match. Try another search or category."))]));
  };
  search.oninput = category.onchange = show;
  bar.onsubmit = e => { e.preventDefault(); show(); };
  show();
}

async function myItems() {
  let editing = null;
  const grid = h("div", { className: "grid" });
  const f = form([
    field("Name", "name"),
    field("Category", "category"),
    select("Condition", "condition", ["New", "Good", "Fair", "Poor"].map(c => [c, t(c)])),
    field("Description", "description", { rows: 3 }, "textarea"),
    field("Photo", "photo", { type: "file", accept: "image/*", required: false })
  ], "Save item", async ({ photo, ...values }) => {
    if (photo.size) values.image = await shrink(photo);
    await api(editing ? `/items/${editing}` : "/items", editing ? "PUT" : "POST", values);
    editing = null;
    f.reset();
    await load();
    say("Item saved");
  });
  f.classList.add("narrow");
  async function load() {
    const mine = (await api("/items")).items.filter(i => i.owner?._id === me.id);
    grid.replaceChildren(...mine.map(item => itemCard(item,
      text(t("Status: {}", t(item.status))),
      h("div", { className: "row" },
        btn("Edit", () => {
          editing = item._id;
          for (const k of ["name", "category", "condition", "description"]) f.elements[k].value = item[k];
          f.scrollIntoView();
        }, "alt"),
        item.status !== "borrowed" && btn("Delete", async () => {
          if (!confirm(t("Delete {}?", item.name))) return;
          await api(`/items/${item._id}`, "DELETE");
          await load();
        }, "alt")))));
    if (!mine.length) grid.append(text(t("You haven't shared anything yet. Add your first item above.")));
  }
  main.append(...heading("My items", "Add something to lend, or update what you've shared."), f, h("h2", { textContent: t("Shared by you") }), grid);
  await load();
}

async function requests() {
  const incoming = h("div", { className: "grid" });
  const outgoing = h("div", { className: "grid" });
  const labels = { pending: "Waiting for approval", approved: "Approved", borrowed: "Borrowed", rejected: "Declined", return_requested: "Return awaiting confirmation", returned: "Returned" };
  const act = (label, r, step, body, cls) => btn(label, async () => {
    await api(`${REQUESTS}/${r._id}/${step}`, "PATCH", body);
    await load();
  }, cls);
  function card(r, owned) {
    const out = ["approved", "borrowed"].includes(r.status);
    const late = (out || r.status === "return_requested") && new Date(r.dueDate) < new Date();
    return h("article", { className: "card" },
      h("h3", { textContent: r.item?.name || t("Deleted item") }),
      text(owned ? t("Requested by {}", r.borrower?.username || t("unknown")) : t("From {}", r.owner?.username || t("unknown"))),
      h("p", { className: late ? "due late" : "due", textContent: t(late ? "Overdue: {}" : "Due: {}", new Date(r.dueDate).toLocaleDateString(root.lang, { dateStyle: "medium" })) }),
      text(t(labels[r.status] || r.status)),
      h("div", { className: "row" },
        owned && r.status === "pending" && act("Approve", r, "decision", { decision: "approved" }),
        owned && r.status === "pending" && act("Decline", r, "decision", { decision: "rejected" }, "alt"),
        !owned && out && act("Mark as returned", r, "return-request"),
        owned && r.status === "return_requested" && act("Confirm return", r, "confirm-return")));
  }
  async function load() {
    const all = (await api(REQUESTS)).requests;
    for (const [grid, owned] of [[incoming, true], [outgoing, false]]) {
      const list = all.filter(r => (r[owned ? "owner" : "borrower"]?._id) === me.id);
      grid.replaceChildren(...(list.length ? list.map(r => card(r, owned)) : [text(t("Nothing here yet."))]));
    }
  }
  main.append(...heading("Requests", "Approve, return and confirm loans."), h("h2", { textContent: t("Others want to borrow") }), incoming, h("h2", { textContent: t("You asked to borrow") }), outgoing);
  await load();
}

function auth() {
  const signup = page === "register";
  const fields = [
    signup && field("Username", "username"),
    field("Email", "email", { type: "email", autocomplete: "email" }),
    field("Password", "password", { type: "password", minLength: signup ? 8 : 0, autocomplete: signup ? "new-password" : "current-password" }),
    signup && select("Preferred language", "preferredLanguage", [["en", "English"], ["zh", "中文"]])
  ].filter(Boolean);
  const f = form(fields, signup ? "Create account" : "Log in", async values => {
    if (signup) {
      await api("/users", "POST", values);
      location.href = "login.html";
      return;
    }
    const data = await api("/auth/login", "POST", values);
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));
    location.href = "index.html";
  });
  main.append(h("div", { className: "narrow" }, ...heading(signup ? "Create your account" : "Welcome back", signup ? "Start lending and borrowing." : "Log in to borrow and lend."), f));
}

renderNav();
if (!me && (page === "my-items" || page === "requests")) logout();
else run(null, { index: menu, browse, "my-items": myItems, requests, login: auth, register: auth }[page]);
