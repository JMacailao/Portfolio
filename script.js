/* =========================================================
   EDIT YOUR PROJECTS HERE
   title       : project name
   kicker      : industry · type (small label above the title)
   description : one or two sentences about what it does
   url         : live website
   repo        : link to the code on GitHub (optional)
   languages   : programming languages used
   database    : databases used (the filter tabs search this)
   featured    : true shows it in the big cards at the top
   preview     : true lets visitors view the live site inside the page;
                 leave it out for private systems (shows "Ask for a demo")
   bg / accent : colors for the card's preview
   ========================================================= */
const PROJECTS = [
  {
    title: "AvilonX Race Clocking",
    kicker: "Sports & clubs · Clocking platform",
    description:
      "Pigeon race clocking for clubs: members, bird bonding with RFID tags and stickers, race entries, clocking by phone NFC or loft readers, and public results.",
    url: "https://www.avilonx.site/",
    preview: true,
    repo: "https://github.com/JMacailao/Avilonx",
    languages: ["PHP", "JavaScript", "Dart", "SQL", "C++ (ESP32)"],
    database: ["MySQL / MariaDB", "Supabase (PostgreSQL)"],
    featured: true,
    bg: "#0b1f3a",
    accent: "#3b82f6",
  },
  {
    title: "AcadLink Grading System",
    kicker: "Education · Grading system",
    description:
      "College grading system with audit trail, backup and restore, and records kept in Firebase, Supabase or Google Sheets. Installable on phones.",
    url: "https://www.acadlink.online/",
    repo: "https://github.com/JMacailao/LunaGocoMedicalCenterGradingSystem",
    languages: ["JavaScript", "HTML", "CSS", "Google Apps Script"],
    database: ["Firebase Firestore", "Supabase (PostgreSQL)", "Google Sheets"],
    featured: true,
    bg: "#e6eefb",
    accent: "#1e40af",
  },
  {
    title: "IT Department Schedule Maker",
    kicker: "Healthcare · Internal tool",
    description:
      "Printable staff-by-date schedule for a hospital IT department, with logins and shared online data.",
    url: "https://itsched.vercel.app/",
    repo: "https://github.com/JMacailao/JeremiahScheduler",
    languages: ["JavaScript", "HTML", "CSS"],
    database: ["Firebase Firestore"],
    featured: true,
    bg: "#eaf0f7",
    accent: "#0f766e",
  },
  {
    title: "LGMC Deliveries Report",
    kicker: "Healthcare · Reporting",
    description:
      "Delivery report tool for a hospital, connected to its ERP database through a small local server.",
    url: "https://jmacailao.github.io/LGMC-Deleviries/",
    repo: "https://github.com/JMacailao/LGMC-Deleviries",
    languages: ["JavaScript", "SQL (T-SQL)", "HTML", "CSS"],
    database: ["Microsoft SQL Server"],
    bg: "#e8f2ee",
    accent: "#15803d",
  },
  {
    title: "AcadLink Website",
    kicker: "Education · Marketing site",
    description:
      "Website for the AcadLink school platform with light and dark mode, animations and an inquiry form.",
    url: "https://www.acadlink.site/",
    preview: true,
    repo: "https://github.com/JMacailao/ACADLINK_WEBSITE",
    languages: ["HTML", "CSS", "JavaScript"],
    database: [],
    bg: "#13315c",
    accent: "#93c5fd",
  },
];

/* =========================================================
   EDIT YOUR TOOLS HERE
   ========================================================= */
const STACK = [
  { group: "Frontend", items: ["JavaScript", "HTML", "CSS", "React", "Tailwind CSS", "Bootstrap"] },
  { group: "Backend & Data", items: ["PHP", "Node.js", "Express", "ASP.NET Core", "REST API", "MySQL", "SQL Server", "PostgreSQL", "Supabase", "Firebase"] },
  { group: "Mobile", items: ["Flutter", "Dart", "Capacitor"] },
  { group: "Tools & AI", items: ["Git", "GitHub", "Vercel", "XAMPP", "AutoCAD", "Claude", "ChatGPT", "Gemini"] },
];

/* Filter tabs above the projects: label + text to look for in "database" */
const DB_FILTERS = [
  ["", "All"],
  ["MySQL", "MySQL"],
  ["PostgreSQL", "Supabase / PostgreSQL"],
  ["Firebase", "Firebase"],
  ["SQL Server", "SQL Server"],
];
const MORE_LIMIT = 6;
const CONTACT_EMAIL = "jeremiahmacailao110102@gmail.com";

/* ========================================================= */

const $ = (id) => document.getElementById(id);

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function host(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch (e) {
    return url;
  }
}

function isDarkColor(hex) {
  const n = parseInt(hex.slice(1), 16);
  const r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  return r * 0.299 + g * 0.587 + b * 0.114 < 140;
}

/* Footer year */
$("year").textContent = new Date().getFullYear();

/* Theme toggle (follows the device setting until the visitor picks one) */
$("themeBtn").addEventListener("click", () => {
  const dark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch (e) {}
});

/* Mobile menu */
const menuBtn = $("menuBtn");
const navLinks = $("navLinks");
menuBtn.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  }),
);

/* Scroll: progress bar, nav shadow, back-to-top, active link */
const sections = ["projects", "experience", "about", "contact"].map($);
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  $("progress").style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
  $("nav").classList.toggle("scrolled", scrollY > 10);
  $("toTop").classList.toggle("show", scrollY > 700);
  let current = "";
  sections.forEach((s) => {
    if (s.getBoundingClientRect().top < 140) current = s.id;
  });
  navLinks.querySelectorAll("a:not(.btn)").forEach((a) =>
    a.classList.toggle("active", a.getAttribute("href") === "#" + current),
  );
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();
$("toTop").addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

/* Scroll reveal */
const revealer =
  "IntersectionObserver" in window
    ? new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("in");
              revealer.unobserve(e.target);
            }
          }),
        { threshold: 0.08 },
      )
    : null;
function watchReveal(root = document) {
  root.querySelectorAll(".reveal:not(.in)").forEach((el) =>
    revealer ? revealer.observe(el) : el.classList.add("in"),
  );
}

/* Projects */
let activeCat = "";
let showAll = false;

/* Live, scaled-down preview of the site inside the card.
   The drawn mock-up sits underneath and shows while the site loads. */
function visual(p, num, total) {
  const dark = isDarkColor(p.bg);
  const address = host(p.url);
  return `
    <div class="p-visual" style="background:${p.bg};--accent:${p.accent}">
      <span class="p-badge">${p.preview ? "Live preview" : "Private system"}</span>
      ${num ? `<span class="p-num" style="color:${dark ? "#fff" : "#141414"}">${String(num).padStart(2, "0")} / ${String(total).padStart(2, "0")}</span>` : ""}
      <div class="browser">
        <div class="browser-bar"><i></i><i></i><i></i><span>${p.preview ? escapeHtml(address) : "Private &middot; demo on request"}</span></div>
        <div class="thumb">
          <div class="mock">
            <div class="mock-nav"><span class="mock-logo" style="color:${p.accent}">${escapeHtml(p.title.split(" ")[0])}</span><span class="mock-links"><i></i><i></i><i></i></span></div>
            <div class="mock-title">${escapeHtml(p.title)}</div>
            <div class="mock-line" style="width:80%"></div>
            <div class="mock-line" style="width:55%"></div>
            <div class="mock-cards"><div></div><div></div><div></div></div>
          </div>
          ${p.preview ? `<iframe src="${p.url}" title="Preview of ${escapeHtml(p.title)}" loading="lazy" tabindex="-1" aria-hidden="true" scrolling="no"></iframe>` : ""}
        </div>
      </div>
      ${p.preview ? `<span class="p-zoom">Click to preview</span>` : ""}
    </div>`;
}

const previewBtn = (p) =>
  p.preview
    ? `<button class="btn btn-dark" type="button" data-preview="${PROJECTS.indexOf(p)}">Preview site</button>`
    : `<a class="btn btn-ghost" href="#contact">Ask for a demo</a>`;
const previewAttr = (p) => (p.preview ? `data-preview="${PROJECTS.indexOf(p)}"` : "");

function featuredCard(p, i, total) {
  const big = i === 0;
  return `
    <article class="p-card ${big ? "" : "small"} ${p.preview ? "" : "private"} reveal" ${previewAttr(p)}>
      ${visual(p, i + 1, total)}
      <div class="p-body">
        <p class="p-kicker">${escapeHtml(p.kicker)}</p>
        <h4>${escapeHtml(p.title)}</h4>
        <p>${escapeHtml(p.description)}</p>
        ${
          big
            ? `<div class="p-meta p-meta-split"><div class="p-stack">Languages<strong>${p.languages.map(escapeHtml).join(" · ")}</strong></div>${p.database.length ? `<div class="p-stack">Database<strong>${p.database.map(escapeHtml).join(" · ")}</strong></div>` : ""}</div>
               <div class="p-actions">${previewBtn(p)}</div>`
            : `<div class="p-meta"><span class="p-stack">${p.languages.slice(0, 3).map(escapeHtml).join(" · ")}${p.database.length ? "<br />" + escapeHtml(p.database[0]) : ""}</span>
               ${p.preview ? `<span class="p-link">Preview &rarr;</span>` : `<a class="p-link" href="#contact">Ask for a demo &rarr;</a>`}</div>`
        }
      </div>
    </article>`;
}

function moreCard(p) {
  return `
    <article class="m-card ${p.preview ? "" : "private"} reveal" ${p.preview ? `${previewAttr(p)} tabindex="0" role="button" aria-label="Preview ${escapeHtml(p.title)}"` : ""}>
      ${visual(p)}
      <div class="p-body">
        <p class="p-kicker">${escapeHtml(p.kicker)}</p>
        <h4>${escapeHtml(p.title)}</h4>
        <p>${escapeHtml(p.description)}</p>
        <div class="p-meta"><span class="p-stack">${p.languages.slice(0, 3).map(escapeHtml).join(" · ")}${p.database.length ? "<br />" + escapeHtml(p.database.join(" · ")) : ""}</span>${p.preview ? `<span class="round-link">&#9655;</span>` : `<a class="p-link" href="#contact">Ask for a demo &rarr;</a>`}</div>
      </div>
    </article>`;
}

/* Fit each 1280px-wide site preview into its card */
const DESKTOP_WIDTH = 1280;
const thumbSizer =
  "ResizeObserver" in window
    ? new ResizeObserver((entries) =>
        entries.forEach((e) => {
          const scale = e.contentRect.width / DESKTOP_WIDTH;
          e.target.style.setProperty("--scale", scale);
          e.target.style.setProperty("--frame-h", e.contentRect.height / scale + "px");
        }),
      )
    : null;
function sizeThumbs() {
  document.querySelectorAll(".thumb").forEach((t) => thumbSizer && thumbSizer.observe(t));
}

/* Preview window: shows the site inside this page instead of opening it */
const modal = $("previewModal");
const modalFrame = $("modalFrame");
let lastFocus = null;

function openPreview(index) {
  const p = PROJECTS[index];
  if (!p || !p.preview) return;
  lastFocus = document.activeElement;
  $("modalTitle").textContent = p.title;
  $("modalUrl").textContent = host(p.url);
  modalFrame.src = p.url;
  setDevice("desktop");
  modal.hidden = false;
  document.body.classList.add("no-scroll");
  $("modalClose").focus();
}

function closePreview() {
  modal.hidden = true;
  modalFrame.src = "about:blank";
  document.body.classList.remove("no-scroll");
  if (lastFocus) lastFocus.focus();
}

function setDevice(device) {
  $("modalStage").dataset.device = device;
  document.querySelectorAll("[data-device]").forEach((b) => {
    if (b.tagName === "BUTTON") b.classList.toggle("active", b.dataset.device === device);
  });
}

$("projects").addEventListener("click", (e) => {
  const target = e.target.closest("[data-preview]");
  if (target) openPreview(Number(target.dataset.preview));
});
$("projects").addEventListener("keydown", (e) => {
  if ((e.key === "Enter" || e.key === " ") && e.target.matches(".m-card")) {
    e.preventDefault();
    openPreview(Number(e.target.dataset.preview));
  }
});
$("modalClose").addEventListener("click", closePreview);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closePreview();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.hidden) closePreview();
});
document.querySelectorAll(".device-btn").forEach((b) =>
  b.addEventListener("click", () => setDevice(b.dataset.device)),
);

const usesDb = (p, key) => !key || p.database.some((d) => d.includes(key));

function matches(p, q) {
  if (!usesDb(p, activeCat)) return false;
  if (!q) return true;
  return [p.title, p.kicker, p.description, ...p.languages, ...p.database].join(" ").toLowerCase().includes(q);
}

function renderTabs() {
  $("filterTabs").innerHTML = DB_FILTERS.map(([key, label]) => {
    const n = PROJECTS.filter((p) => usesDb(p, key)).length;
    return `<button class="tab ${key === activeCat ? "active" : ""}" data-cat="${key}" role="tab" aria-selected="${key === activeCat}">${label} <span class="count">${n}</span></button>`;
  }).join("");
}

function renderProjects() {
  const q = $("projectSearch").value.trim().toLowerCase();
  const list = PROJECTS.filter((p) => matches(p, q));
  const featured = list.filter((p) => p.featured);
  const more = list.filter((p) => !p.featured);
  const shown = showAll ? more : more.slice(0, MORE_LIMIT);

  $("featuredGrid").innerHTML = featured.map((p, i) => featuredCard(p, i, featured.length)).join("");
  $("featuredGrid").hidden = !featured.length;
  $("featuredGrid").previousElementSibling.hidden = !featured.length;
  $("featuredCount").textContent = featured.length + (featured.length === 1 ? " project" : " projects");

  $("moreGrid").innerHTML = shown.map(moreCard).join("");
  $("moreGrid").hidden = !more.length;
  $("moreGrid").previousElementSibling.hidden = !more.length;
  $("moreCount").textContent = `Showing ${shown.length} of ${more.length}`;

  const btn = $("showAllBtn");
  btn.hidden = more.length <= MORE_LIMIT;
  btn.textContent = showAll ? "Show fewer projects" : `Show all ${more.length} projects`;

  $("emptyMsg").hidden = list.length > 0;
  watchReveal($("projects"));
  sizeThumbs();
}

$("filterTabs").addEventListener("click", (e) => {
  const tab = e.target.closest(".tab");
  if (!tab) return;
  activeCat = tab.dataset.cat;
  renderTabs();
  renderProjects();
});
$("projectSearch").addEventListener("input", renderProjects);
$("showAllBtn").addEventListener("click", () => {
  showAll = !showAll;
  renderProjects();
});

/* Stack */
$("stackList").innerHTML = STACK.map(
  (row) => `
  <div class="stack-row reveal">
    <div><h3>${escapeHtml(row.group)}</h3><small>${row.items.length} tools</small></div>
    <div class="chips">${row.items
      .map((name) => {
        const icon = ICONS[name];
        const logo = icon
          ? `<svg viewBox="0 0 24 24" aria-hidden="true" style="--brand:${icon.hex}"><path d="${icon.path}"/></svg>`
          : "";
        return `<span class="chip"><b>${logo}</b>${escapeHtml(name)}</span>`;
      })
      .join("")}</div>
  </div>`,
).join("");

/* Contact form tabs */
document.querySelectorAll(".form-tab").forEach((tab) =>
  tab.addEventListener("click", () => {
    document.querySelectorAll(".form-tab").forEach((t) => {
      t.classList.toggle("active", t === tab);
      t.setAttribute("aria-selected", t === tab);
    });
    document.querySelectorAll("[data-panel-id]").forEach((panel) => {
      panel.hidden = panel.dataset.panelId !== tab.dataset.panel;
    });
  }),
);

/* Quote form: opens the visitor's email app with the request filled in */
$("quoteForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(e.target);
  const subject = "Project inquiry: " + data.get("type") + " (" + data.get("name") + ")";
  const body = [
    "Name: " + data.get("name"),
    "Business or school: " + (data.get("business") || "-"),
    "Project type: " + data.get("type"),
    "Budget: " + (data.get("budget") || "-"),
    "",
    data.get("details"),
  ].join("\n");
  location.href =
    "mailto:" + CONTACT_EMAIL +
    "?subject=" + encodeURIComponent(subject) +
    "&body=" + encodeURIComponent(body);
});

renderTabs();
renderProjects();
watchReveal();
