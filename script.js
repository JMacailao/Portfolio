/* =========================================================
   EDIT YOUR PROJECTS HERE
   title       : project name
   description : one or two sentences about what it does
   url         : link to the live website, or to the GitHub repo
   repo        : link to the code on GitHub (optional)
   tags        : languages and tools used (optional)
   image       : your own screenshot, e.g. "images/acadlink.png" (optional).
                 Use this for sites that can't be shown in the preview.
   ========================================================= */
const PROJECTS = [
  {
    title: "AcadLink School Information & Grading System",
    description:
      "Full school system: enrollment, student and teacher accounts, payment plans, accounting, grading and parent / student portals.",
    url: "https://acadlink.wuaze.com/",
    repo: "https://github.com/JMacailao/acadlink",
    tags: ["PHP", "MySQL", "JavaScript", "HTML", "CSS"],
  },
  {
    title: "AvilonX Race Clocking",
    description:
      "Pigeon race clocking for clubs: members, bird bonding with RFID tags and stickers, race entries, clocking by phone NFC or loft readers, and public results.",
    url: "https://github.com/JMacailao/Avilonx",
    repo: "https://github.com/JMacailao/Avilonx",
    tags: ["PHP", "MySQL", "JavaScript", "Supabase", "Flutter"],
  },
  {
    title: "POS System",
    description:
      "Point of sale with products, stock, sales, expenses, users and an audit log, sales charts, and an Android app.",
    url: "https://github.com/JMacailao/Point-Of-sale-",
    repo: "https://github.com/JMacailao/Point-Of-sale-",
    tags: ["JavaScript", "Supabase", "Firebase", "Chart.js", "Android"],
  },
  {
    title: "IT Department Schedule Maker",
    description:
      "Printable staff-by-date schedule for a hospital IT department, with logins and shared online data.",
    url: "https://github.com/JMacailao/JeremiahScheduler",
    repo: "https://github.com/JMacailao/JeremiahScheduler",
    tags: ["JavaScript", "HTML", "CSS", "Firebase"],
  },
  {
    title: "AcadLink Grading System",
    description:
      "College grading system with audit trail, backup and restore, and records kept in Firebase, Supabase or Google Sheets. Installable on phones.",
    url: "http://www.acadlink.online/",
    repo: "https://github.com/JMacailao/LunaGocoMedicalCenterGradingSystem",
    tags: ["JavaScript", "Firebase", "Supabase", "Tailwind"],
  },
  {
    title: "AcadLink Website",
    description:
      "Marketing website for AcadLink with light and dark mode, animations and an inquiry form.",
    url: "https://www.acadlink.site/",
    repo: "https://github.com/JMacailao/ACADLINK_WEBSITE",
    tags: ["HTML", "CSS", "JavaScript"],
  },
  {
    title: "LGMC Deliveries Report",
    description:
      "Delivery report tool for a hospital, connected to its ERP database through a small server.",
    url: "https://jmacailao.github.io/LGMC-Deleviries/",
    repo: "https://github.com/JMacailao/LGMC-Deleviries",
    tags: ["JavaScript", "Node.js", "SQL Server"],
  },
  {
    title: "Civil Service Exam Reviewer",
    description: "Practice quiz to help people prepare for the Civil Service Exam.",
    url: "https://jmacailao.github.io/CSE_Game/",
    repo: "https://github.com/JMacailao/CSE_Game",
    tags: ["HTML", "CSS", "JavaScript"],
  },
  {
    title: "Trending.ph Storefront",
    description: "Online store front with an admin dashboard for products.",
    url: "https://trendingph.com/",
    repo: "https://github.com/JMacailao/my-storefront",
    tags: ["HTML", "JavaScript", "Firebase"],
  },
  {
    title: "Facebook Page Monitoring System",
    description: "Tracks and monitors Facebook page activity.",
    url: "https://pagemonitoringsystem.site.je/",
    tags: ["Web App"],
  },
];

/* =========================================================
   EDIT YOUR AI TOOLS HERE
   level : 0 to 100
   uses  : what you use it for
   ========================================================= */
const AI_TOOLS = [
  { name: "Claude", level: 90, uses: "Coding, writing, debugging" },
  { name: "ChatGPT", level: 85, uses: "Brainstorming, research, content" },
  { name: "Gemini", level: 75, uses: "Research, summaries" },
  { name: "Manus", level: 65, uses: "AI agents, automation" },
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
document.getElementById("aiList").innerHTML = AI_TOOLS.map((tool) => {
  const level = Math.max(0, Math.min(100, tool.level));
  return `
    <li class="ai-row">
      <div class="ai-row-top">
        <div>
          <span class="ai-name">${escapeHtml(tool.name)}</span>
          <span class="ai-uses"> &middot; ${escapeHtml(tool.uses)}</span>
        </div>
        <span class="ai-percent">${level}%</span>
      </div>
      <div class="ai-bar" role="meter" aria-valuemin="0" aria-valuemax="100"
           aria-valuenow="${level}" aria-label="${escapeHtml(tool.name)} proficiency">
        <span style="width:${level}%"></span>
      </div>
    </li>`;
}).join("");

/* Quote form: opens the visitor's email app with the request filled in */
const CONTACT_EMAIL = "jeremiahmacailao110102@gmail.com";
document.getElementById("quoteForm").addEventListener("submit", (e) => {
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
  window.location.href =
    "mailto:" + CONTACT_EMAIL +
    "?subject=" + encodeURIComponent(subject) +
    "&body=" + encodeURIComponent(body);
});

/* Projects */
const grid = document.getElementById("projectGrid");
grid.innerHTML = PROJECTS.map(
  (p, i) => `
  <button class="project-card" type="button" data-index="${i}">
    <h3>${escapeHtml(p.title)}</h3>
    ${p.description ? `<p class="desc">${escapeHtml(p.description)}</p>` : ""}
    <p class="domain">${isGitHub(p.url) ? "Code on GitHub" : escapeHtml(getHost(p.url))}</p>
    <ul class="tags">${(p.tags || []).map((t) => `<li>${escapeHtml(t)}</li>`).join("")}</ul>
  </button>`,
).join("");

grid.addEventListener("click", (e) => {
  const card = e.target.closest(".project-card");
  if (card) showProject(Number(card.dataset.index));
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
  const codeLink = document.getElementById("previewCode");
  codeLink.hidden = !project.repo || github;
  if (project.repo) codeLink.href = project.repo;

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
