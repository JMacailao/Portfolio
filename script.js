/* =========================================================
   EDIT YOUR PROJECTS HERE
   title       : project name
   category    : short label, e.g. "Education", "Healthcare"
   description : one or two sentences about what it does
   url         : link to the live website, or to the GitHub repo
   repo        : link to the code on GitHub (optional)
   languages   : programming languages used
   database    : database(s) used. Use [] for a site with no database.
   stack       : frameworks, libraries and services (optional)
   image       : your own screenshot, e.g. "images/acadlink.png" (optional).
                 Use this for sites that can't be shown in the preview.
   ========================================================= */
const PROJECTS = [
  {
    title: "AcadLink School Information & Grading System",
    category: "Education",
    description:
      "Full school system: enrollment, student and teacher accounts, payment plans, accounting, grading and parent / student portals.",
    url: "https://acadlink.wuaze.com/",
    repo: "https://github.com/JMacailao/acadlink",
    languages: ["PHP", "JavaScript", "SQL", "HTML", "CSS"],
    database: ["MySQL / MariaDB"],
    stack: ["PDO", "Apache", "phpMyAdmin"],
  },
  {
    title: "AvilonX Race Clocking",
    category: "Sports & clubs",
    description:
      "Pigeon race clocking for clubs: members, bird bonding with RFID tags and stickers, race entries, clocking by phone NFC or loft readers, and public results.",
    url: "https://github.com/JMacailao/Avilonx",
    repo: "https://github.com/JMacailao/Avilonx",
    languages: ["PHP", "JavaScript", "Dart", "SQL", "C++ (ESP32)"],
    database: ["MySQL / MariaDB", "Supabase (PostgreSQL)"],
    stack: ["Flutter", "REST API", "RFID / NFC", "PWA"],
  },
  {
    title: "POS System",
    category: "Retail",
    description:
      "Point of sale with products, stock, sales, expenses, users and an audit log, sales charts, and an Android app.",
    url: "https://github.com/JMacailao/Point-Of-sale-",
    repo: "https://github.com/JMacailao/Point-Of-sale-",
    languages: ["JavaScript", "Java", "SQL", "HTML", "CSS"],
    database: ["Supabase (PostgreSQL)"],
    stack: ["Firebase Auth", "Supabase Storage", "Row Level Security", "Chart.js", "Android"],
  },
  {
    title: "IT Department Schedule Maker",
    category: "Healthcare",
    description:
      "Printable staff-by-date schedule for a hospital IT department, with logins and shared online data.",
    url: "https://github.com/JMacailao/JeremiahScheduler",
    repo: "https://github.com/JMacailao/JeremiahScheduler",
    languages: ["JavaScript", "HTML", "CSS"],
    database: ["Firebase Firestore"],
    stack: ["Firebase Auth"],
  },
  {
    title: "AcadLink Grading System",
    category: "Education",
    description:
      "College grading system with audit trail, backup and restore, and records kept in Firebase, Supabase or Google Sheets. Installable on phones.",
    url: "http://www.acadlink.online/",
    repo: "https://github.com/JMacailao/LunaGocoMedicalCenterGradingSystem",
    languages: ["JavaScript", "HTML", "CSS", "Google Apps Script"],
    database: ["Firebase Firestore", "Supabase (PostgreSQL)", "Google Sheets"],
    stack: ["Bootstrap 5", "Tailwind CSS", "PWA", "Vercel"],
  },
  {
    title: "AcadLink Website",
    category: "Marketing site",
    description:
      "Marketing website for AcadLink with light and dark mode, animations and an inquiry form.",
    url: "https://www.acadlink.site/",
    repo: "https://github.com/JMacailao/ACADLINK_WEBSITE",
    languages: ["HTML", "CSS", "JavaScript"],
    database: [],
    stack: ["GitHub Pages", "SEO"],
  },
  {
    title: "LGMC Deliveries Report",
    category: "Healthcare",
    description:
      "Delivery report tool for a hospital, connected to its ERP database through a small local server.",
    url: "https://jmacailao.github.io/LGMC-Deleviries/",
    repo: "https://github.com/JMacailao/LGMC-Deleviries",
    languages: ["JavaScript", "SQL", "HTML", "CSS"],
    database: ["Microsoft SQL Server"],
    stack: ["Node.js", "Express"],
  },
  {
    title: "Civil Service Exam Reviewer",
    category: "Education",
    description:
      "Practice quiz and mock exam to help people prepare for the Civil Service Exam.",
    url: "https://jmacailao.github.io/CSE_Game/",
    repo: "https://github.com/JMacailao/CSE_Game",
    languages: ["JavaScript", "HTML", "CSS", "Python"],
    database: ["Firebase Firestore"],
    stack: ["Firebase Auth", "PWA"],
  },
  {
    title: "Trending.ph Storefront",
    category: "E-commerce",
    description: "Online store front with an admin dashboard for products.",
    url: "https://trendingph.com/",
    repo: "https://github.com/JMacailao/my-storefront",
    languages: ["HTML", "JavaScript"],
    database: ["Firebase Realtime Database"],
    stack: [],
  },
  {
    title: "Facebook Page Monitoring System",
    category: "Monitoring",
    description: "Tracks and monitors Facebook page activity.",
    url: "https://pagemonitoringsystem.site.je/",
    // TODO: add the languages and database this system uses
    languages: [],
    database: null,
    stack: [],
  },
];

/* Filter buttons above the projects: label + text to look for in "database" */
const DB_FILTERS = [
  { label: "All", match: "" },
  { label: "MySQL", match: "MySQL" },
  { label: "Supabase / PostgreSQL", match: "PostgreSQL" },
  { label: "Firebase", match: "Firebase" },
  { label: "SQL Server", match: "SQL Server" },
];

/* =========================================================
   EDIT YOUR AI TOOLS HERE
   uses : what you use it for
   ========================================================= */
const AI_TOOLS = [
  { name: "Claude", uses: "Coding, code review, debugging" },
  { name: "ChatGPT", uses: "Brainstorming, research, content" },
  { name: "Gemini", uses: "Research, summaries" },
  { name: "Manus", uses: "AI agents, automation" },
];

/* Free hosts that block previews inside other websites */
const BLOCKED_HOSTS = [
  "wuaze.com",
  "rf.gd",
  "epizy.com",
  "infinityfreeapp.com",
  "great-site.net",
  "free.nf",
  "gt.tc",
  "42web.io",
  "ct.ws",
  "kesug.com",
  "lovestoblog.com",
];

/* ========================================================= */

function getHost(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch (e) {
    return url;
  }
}

function isGitHub(url) {
  return getHost(url) === "github.com";
}

function isBlocked(url) {
  const host = getHost(url);
  return BLOCKED_HOSTS.some((d) => host === d || host.endsWith("." + d));
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

/* Footer year */
document.getElementById("year").textContent = new Date().getFullYear();

/* Mobile menu */
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
menuBtn.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
navLinks.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  }),
);

/* AI tools */
document.getElementById("aiList").innerHTML = AI_TOOLS.map(
  (tool) => `
    <li><strong>${escapeHtml(tool.name)}</strong><span>${escapeHtml(tool.uses)}</span></li>`,
).join("");

/* Quote form: opens the visitor's email app with the request filled in */
const CONTACT_EMAIL = "jeremiahmacailao110102@gmail.com";
document.getElementById("quoteForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(e.target);
  const subject = "Portfolio inquiry: " + data.get("type") + " (" + data.get("name") + ")";
  const body = [
    "Name: " + data.get("name"),
    "Company / school / business: " + (data.get("business") || "-"),
    "Reaching out about: " + data.get("type"),
    "Budget or salary range: " + (data.get("budget") || "-"),
    "",
    data.get("details"),
  ].join("\n");
  window.location.href =
    "mailto:" + CONTACT_EMAIL +
    "?subject=" + encodeURIComponent(subject) +
    "&body=" + encodeURIComponent(body);
});

/* Projects */
const grid = document.getElementById("projectGrid");

function tagList(items, cls) {
  return `<ul class="tags ${cls || ""}">${items
    .map((t) => `<li>${escapeHtml(t)}</li>`)
    .join("")}</ul>`;
}

function specRow(label, value) {
  return `<div class="spec"><dt>${label}</dt><dd>${value}</dd></div>`;
}

function databaseCell(db) {
  if (db === null || db === undefined) return `<span class="spec-none">Not listed</span>`;
  if (!db.length) return `<span class="spec-none">None (static site)</span>`;
  return tagList(db, "tags-db");
}

grid.innerHTML = PROJECTS.map((p, i) => {
  const github = isGitHub(p.url);
  const specs = [
    p.languages && p.languages.length ? specRow("Languages", tagList(p.languages)) : "",
    specRow("Database", databaseCell(p.database)),
    p.stack && p.stack.length ? specRow("Built with", tagList(p.stack, "tags-plain")) : "",
  ].join("");
  return `
  <article class="project-card" data-index="${i}">
    <div class="project-top">
      <span class="project-cat">${escapeHtml(p.category || "Project")}</span>
      <span class="project-status">${github ? "Source on GitHub" : "Live"}</span>
    </div>
    <h3>${escapeHtml(p.title)}</h3>
    ${p.description ? `<p class="desc">${escapeHtml(p.description)}</p>` : ""}
    <dl class="specs">${specs}</dl>
    <div class="project-actions">
      <button type="button" class="link-btn" data-preview="${i}">Preview</button>
      ${github ? "" : `<a href="${escapeHtml(p.url)}" target="_blank" rel="noopener">Live site &#8599;</a>`}
      ${p.repo ? `<a href="${escapeHtml(p.repo)}" target="_blank" rel="noopener">Source code &#8599;</a>` : ""}
    </div>
  </article>`;
}).join("");

grid.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-preview]");
  if (!btn) return;
  showProject(Number(btn.dataset.preview));
  document.getElementById("preview").scrollIntoView({ behavior: "smooth", block: "nearest" });
});

/* Database filters */
const filters = document.getElementById("filters");
filters.innerHTML = DB_FILTERS.map((f, i) => {
  const count = PROJECTS.filter(
    (p) => !f.match || (p.database || []).some((d) => d.includes(f.match)),
  ).length;
  return `<button type="button" class="filter${i === 0 ? " active" : ""}" data-filter="${i}" aria-pressed="${i === 0}">
    ${escapeHtml(f.label)} <span>${count}</span></button>`;
}).join("");

filters.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-filter]");
  if (!btn) return;
  const f = DB_FILTERS[Number(btn.dataset.filter)];
  filters.querySelectorAll(".filter").forEach((b) => {
    b.classList.toggle("active", b === btn);
    b.setAttribute("aria-pressed", b === btn);
  });
  grid.querySelectorAll(".project-card").forEach((card) => {
    const p = PROJECTS[Number(card.dataset.index)];
    card.hidden = !!f.match && !(p.database || []).some((d) => d.includes(f.match));
  });
});

/* Preview */
const frame = document.getElementById("previewFrame");
const image = document.getElementById("previewImg");
const message = document.getElementById("previewMessage");

function showProject(index) {
  const project = PROJECTS[index];
  if (!project) return;

  grid
    .querySelectorAll(".project-card")
    .forEach((card, i) => card.classList.toggle("active", i === index));

  document.getElementById("previewUrl").textContent = project.url;
  const github = isGitHub(project.url);
  const openLink = document.getElementById("previewOpen");
  openLink.href = project.url;
  openLink.innerHTML = github ? "View on GitHub &#8599;" : "Open site &#8599;";
  const msgLink = document.getElementById("previewMsgLink");
  msgLink.href = project.url;
  msgLink.textContent = github ? "View the code on GitHub" : "Open the website";

  frame.hidden = true;
  image.hidden = true;
  message.hidden = true;

  if (project.image) {
    // Your own screenshot
    image.src = project.image;
    image.alt = "Screenshot of " + project.title;
    image.hidden = false;
  } else if (github) {
    frame.src = "about:blank";
    document.getElementById("previewTitle").textContent = project.title;
    document.getElementById("previewNote").textContent =
      project.description || "This project's code is on GitHub.";
    message.hidden = false;
  } else if (isBlocked(project.url)) {
    frame.src = "about:blank";
    document.getElementById("previewTitle").textContent =
      "This site can't be displayed here.";
    document.getElementById("previewNote").textContent =
      getHost(project.url) +
      " is on a host that doesn't allow previews inside other pages.";
    message.hidden = false;
  } else {
    frame.src = project.url;
    frame.hidden = false;
  }
}

if (PROJECTS.length) showProject(0);
