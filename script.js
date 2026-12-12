/* =========================================================
   EDIT YOUR PROJECTS HERE
   title       : project name
   kicker      : industry · type (small label above the title)
   description : one or two sentences about what it does
   url         : live website (leave "" if there is none)
   repo        : link to the code on GitHub (optional)
   stack       : languages and tools used
   category    : "systems", "webapps" or "websites" (used by the filter tabs)
   featured    : true shows it in the big cards at the top
   bg / accent : colors for the card's preview
   ========================================================= */
const PROJECTS = [
  {
    title: "AcadLink SIS & Grading",
    kicker: "Education · School system",
    description:
      "Full school information system: enrollment, student and teacher accounts, payment plans, accounting, grading, and parent and student portals.",
    url: "https://acadlink.wuaze.com/",
    repo: "https://github.com/JMacailao/acadlink",
    stack: ["PHP", "MySQL", "JavaScript"],
    category: "systems",
    featured: true,
    bg: "#0f2a4a",
    accent: "#3b82f6",
  },
  {
    title: "AvilonX Race Clocking",
    kicker: "Sports clubs · Clocking platform",
    description:
      "Pigeon race clocking for clubs: members, RFID and NFC bird bonding, race entries, clocking and public results.",
    url: "",
    repo: "https://github.com/JMacailao/Avilonx",
    stack: ["PHP", "Supabase", "Flutter"],
    category: "systems",
    featured: true,
    bg: "#e8eefc",
    accent: "#4f46e5",
  },
  {
    title: "POS System",
    kicker: "Retail · Point of sale",
    description:
      "Point of sale with products, stock, sales, expenses, users, audit log, sales charts and an Android app.",
    url: "",
    repo: "https://github.com/JMacailao/Point-Of-sale-",
    stack: ["JavaScript", "Supabase", "Firebase"],
    category: "systems",
    featured: true,
    bg: "#f6ece6",
    accent: "#ea580c",
  },
  {
    title: "AcadLink Grading System",
    kicker: "Education · Web app",
    description:
      "College grading system with audit trail, backup and restore, and records in Firebase, Supabase or Google Sheets.",
    url: "http://www.acadlink.online/",
    repo: "https://github.com/JMacailao/LunaGocoMedicalCenterGradingSystem",
    stack: ["JavaScript", "Firebase", "Tailwind"],
    category: "webapps",
    bg: "#e6f0fb",
    accent: "#2563eb",
  },
  {
    title: "LGMC Deliveries Report",
    kicker: "Healthcare · Reporting",
    description:
      "Hospital delivery report tool that reads ERP data from SQL Server through a Node.js server.",
    url: "https://jmacailao.github.io/LGMC-Deleviries/",
    repo: "https://github.com/JMacailao/LGMC-Deleviries",
    stack: ["Node.js", "SQL Server"],
    category: "webapps",
    bg: "#e5f4ea",
    accent: "#16a34a",
  },
  {
    title: "IT Department Schedule Maker",
    kicker: "Healthcare · Internal tool",
    description:
      "Printable staff-by-date schedule for a hospital IT department, with logins and shared online data.",
    url: "",
    repo: "https://github.com/JMacailao/JeremiahScheduler",
    stack: ["JavaScript", "Firebase"],
    category: "webapps",
    bg: "#eef2f6",
    accent: "#0f766e",
  },
  {
    title: "Campus Canteen POS",
    kicker: "Food service · Point of sale",
    description:
      "Point of sale, inventory and student and staff credit system for a canteen, with barcode scanning and reports.",
    url: "",
    repo: "https://github.com/JMacailao/LunaGocoMedicalcenterCanteen",
    stack: ["React", "Firebase", "Supabase"],
    category: "systems",
    bg: "#fdf3e1",
    accent: "#d97706",
  },
  {
    title: "AcadLink Website",
    kicker: "Education · Marketing site",
    description:
      "Product website with light and dark mode, animations and an inquiry form.",
    url: "https://www.acadlink.site/",
    repo: "https://github.com/JMacailao/ACADLINK_WEBSITE",
    stack: ["HTML", "CSS", "JavaScript"],
    category: "websites",
    bg: "#101826",
    accent: "#60a5fa",
  },
  {
    title: "Trending.ph Storefront",
    kicker: "E-commerce · Online store",
    description: "Online store front with an admin dashboard for products.",
    url: "https://trendingph.com/",
    repo: "https://github.com/JMacailao/my-storefront",
    stack: ["HTML", "JavaScript", "Firebase"],
    category: "websites",
    bg: "#fde8ec",
    accent: "#e11d48",
  },
  {
    title: "Church Certificate System",
    kicker: "Churches · Records",
    description:
      "Dedication certificate registry for churches and pastors, with PDF and Word certificate export.",
    url: "",
    repo: "https://github.com/JMacailao/GMCWEB",
    stack: ["JavaScript", "Firebase", "jsPDF"],
    category: "webapps",
    bg: "#f1ecfb",
    accent: "#7c3aed",
  },
  {
    title: "Civil Service Exam Reviewer",
    kicker: "Education · Quiz app",
    description: "Practice quiz to help people prepare for the Civil Service Exam.",
    url: "https://jmacailao.github.io/CSE_Game/",
    repo: "https://github.com/JMacailao/CSE_Game",
    stack: ["HTML", "CSS", "JavaScript"],
    category: "webapps",
    bg: "#eaf6fb",
    accent: "#0284c7",
  },
  {
    title: "Facebook Page Monitoring",
    kicker: "Social media · Monitoring",
    description: "Tracks and monitors Facebook page activity.",
    url: "https://pagemonitoringsystem.site.je/",
    repo: "",
    stack: ["Web App"],
    category: "webapps",
    bg: "#e7effd",
    accent: "#1d4ed8",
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

const CATEGORIES = [
  ["all", "All"],
  ["systems", "Systems"],
  ["webapps", "Web apps"],
  ["websites", "Websites"],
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

/* Theme toggle */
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
let activeCat = "all";
let showAll = false;

function visual(p, num, total) {
  const dark = isDarkColor(p.bg);
  const label = p.url ? "Live site" : "Code on GitHub";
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
            ? `<div class="p-meta"><div class="p-stack">Stack<strong>${p.stack.map(escapeHtml).join(" · ")}</strong></div></div>
               <div class="p-actions">${links(p)}</div>`
            : `<div class="p-meta"><span class="p-stack">${p.stack.map(escapeHtml).join(" · ")}</span>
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
        <div class="p-meta"><span class="p-stack">${p.stack.map(escapeHtml).join(" · ")}</span><span class="round-link">&nearr;</span></div>
      </div>
    </a>`;
}

function matches(p, q) {
  if (activeCat !== "all" && p.category !== activeCat) return false;
  if (!q) return true;
  return [p.title, p.kicker, p.description, ...p.stack].join(" ").toLowerCase().includes(q);
}

function renderTabs() {
  $("filterTabs").innerHTML = CATEGORIES.map(([key, label]) => {
    const n = key === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.category === key).length;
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
