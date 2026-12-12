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
   bg / accent : colors for the card's preview
   ========================================================= */
const PROJECTS = [
  {
    title: "AvilonX Race Clocking",
    kicker: "Sports & clubs · Clocking platform",
    description:
      "Pigeon race clocking for clubs: members, bird bonding with RFID tags and stickers, race entries, clocking by phone NFC or loft readers, and public results.",
    url: "https://www.avilonx.site/",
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
  {
    group: "Frontend",
    items: [["JS", "JavaScript"], ["H5", "HTML"], ["C3", "CSS"], ["Re", "React"], ["Tw", "Tailwind"], ["B", "Bootstrap"]],
  },
  {
    group: "Backend & Data",
    items: [["php", "PHP"], ["No", "Node.js"], ["Ex", "Express"], [".N", "ASP.NET Core"], ["</>", "REST API"], ["My", "MySQL"], ["SQL", "SQL Server"], ["Pg", "PostgreSQL"], ["Su", "Supabase"], ["Fb", "Firebase"]],
  },
  {
    group: "Mobile",
    items: [["Fl", "Flutter"], ["Ca", "Capacitor"]],
  },
  {
    group: "Tools & AI",
    items: [["Git", "Git"], ["GH", "GitHub"], ["Ve", "Vercel"], ["X", "XAMPP"], ["AC", "AutoCAD"], ["Cl", "Claude"], ["AI", "ChatGPT"], ["Ge", "Gemini"]],
  },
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

function visual(p, num, total) {
  const dark = isDarkColor(p.bg);
  const label = p.url ? "Live site" : "Code on GitHub";
  // every project above has a live url; repo-only projects still work
  const address = p.url ? host(p.url) : host(p.repo) + "/" + p.repo.split("/").pop();
  return `
    <div class="p-visual" style="background:${p.bg};--accent:${p.accent}">
      <span class="p-badge">${label}</span>
      ${num ? `<span class="p-num" style="color:${dark ? "#fff" : "#141414"}">${String(num).padStart(2, "0")} / ${String(total).padStart(2, "0")}</span>` : ""}
      <div class="browser">
        <div class="browser-bar"><i></i><i></i><i></i><span>${escapeHtml(address)}</span></div>
        <div class="mock">
          <div class="mock-nav"><span class="mock-logo" style="color:${p.accent}">${escapeHtml(p.title.split(" ")[0])}</span><span class="mock-links"><i></i><i></i><i></i></span></div>
          <div class="mock-title">${escapeHtml(p.title)}</div>
          <div class="mock-line" style="width:80%"></div>
          <div class="mock-line" style="width:55%"></div>
          <div class="mock-cards"><div></div><div></div><div></div></div>
        </div>
      </div>
    </div>`;
}

function links(p) {
  const out = [];
  if (p.url) out.push(`<a class="btn btn-dark" href="${p.url}" target="_blank" rel="noopener">Live site &nearr;</a>`);
  if (p.repo) out.push(`<a class="btn btn-ghost" href="${p.repo}" target="_blank" rel="noopener">View code &nearr;</a>`);
  return out.join("");
}

function featuredCard(p, i, total) {
  const big = i === 0;
  return `
    <article class="p-card ${big ? "" : "small"} reveal">
      ${visual(p, i + 1, total)}
      <div class="p-body">
        <p class="p-kicker">${escapeHtml(p.kicker)}</p>
        <h4>${escapeHtml(p.title)}</h4>
        <p>${escapeHtml(p.description)}</p>
        ${
          big
            ? `<div class="p-meta p-meta-split"><div class="p-stack">Languages<strong>${p.languages.map(escapeHtml).join(" · ")}</strong></div>${p.database.length ? `<div class="p-stack">Database<strong>${p.database.map(escapeHtml).join(" · ")}</strong></div>` : ""}</div>
               <div class="p-actions">${links(p)}</div>`
            : `<div class="p-meta"><span class="p-stack">${p.languages.slice(0, 3).map(escapeHtml).join(" · ")}${p.database.length ? "<br />" + escapeHtml(p.database[0]) : ""}</span>
               <a class="p-link" href="${p.url || p.repo}" target="_blank" rel="noopener">${p.url ? "Live site" : "Code"} &rarr;</a></div>`
        }
      </div>
    </article>`;
}

function moreCard(p) {
  const href = p.url || p.repo;
  return `
    <a class="m-card reveal" href="${href}" target="_blank" rel="noopener">
      ${visual(p)}
      <div class="p-body">
        <p class="p-kicker">${escapeHtml(p.kicker)}</p>
        <h4>${escapeHtml(p.title)}</h4>
        <p>${escapeHtml(p.description)}</p>
        <div class="p-meta"><span class="p-stack">${p.languages.slice(0, 3).map(escapeHtml).join(" · ")}${p.database.length ? "<br />" + escapeHtml(p.database.join(" · ")) : ""}</span><span class="round-link">&nearr;</span></div>
      </div>
    </a>`;
}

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
      .map(([abbr, name]) => `<span class="chip"><b>${escapeHtml(abbr)}</b>${escapeHtml(name)}</span>`)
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
