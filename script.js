"use strict";

// ---------- data ----------
const SKILLS = {
  awsSkills: ["EC2", "S3", "Lambda", "EKS", "API Gateway", "CloudWatch", "VPC", "SNS", "Systems Manager"],
  cicdSkills: ["Jenkins", "GitHub Actions", "Azure DevOps", "ArgoCD", "Git"],
  containerSkills: ["Docker", "Kubernetes (EKS, AKS)"],
  iacSkills: ["Terraform", "Ansible", "Helm"],
  azureSkills: ["AKS", "ACR", "Azure DevOps Pipelines"],
  dbSkills: ["MySQL", "PostgreSQL", "DynamoDB", "MongoDB"],
  langOsSkills: ["Python", "Bash/Shell", "Go", "JavaScript", "Java", "Linux", "Nginx", "SonarQube"],
  p1Stack: ["Jenkins", "Docker", "Kubernetes", "Terraform", "SonarQube", "Trivy"],
  p2Stack: ["Azure DevOps", "ArgoCD", "AKS", "Docker", "Linux"],
  p3Stack: ["Lambda", "SNS", "DynamoDB", "API Gateway", "Terraform", "CloudWatch"],
};

for (const [id, list] of Object.entries(SKILLS)) {
  const el = document.getElementById(id);
  if (!el) continue;
  el.innerHTML = list.map((s) => `<span>${s}</span>`).join("");
}

// ---------- pixel glyphs ----------
const PLUS_PATTERN = "010111010";
const GLYPHS = {
  gaming: "0111011111101011111101010",
  reading: "1111110001101011000111111",
  badminton: "0111010001100010111000100",
  football: "0111011011101011101101110",
  sketching: "0001100110011001100010000",
  star: "0101011111111110111000100",
};

function fillGrid(el, pattern) {
  el.innerHTML = "";
  for (const bit of pattern) {
    const i = document.createElement("i");
    if (bit === "1") i.className = "on";
    el.appendChild(i);
  }
}

document.querySelectorAll(".pixel-icon").forEach((el) => fillGrid(el, PLUS_PATTERN));
document.querySelectorAll(".pixel-glyph").forEach((el) => {
  const name = el.dataset.glyph;
  if (GLYPHS[name]) fillGrid(el, GLYPHS[name]);
});

// ---------- mobile nav ----------
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

function setNavOpen(open) {
  navLinks.classList.toggle("open", open);
  navToggle.classList.toggle("open", open);
  navToggle.setAttribute("aria-expanded", String(open));
}

navToggle.addEventListener("click", () => setNavOpen(!navLinks.classList.contains("open")));
navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setNavOpen(false)));

// ---------- terminal typing animation ----------
const TERMINAL_LINES = [
  { isPrompt: true, text: "whoami" },
  { isPrompt: false, text: "neel-barvaliya · devops / cloud engineer" },
  { isPrompt: true, text: "kubectl get pipeline-status" },
  { isPrompt: false, text: "jenkins ............ automated" },
  { isPrompt: false, text: "terraform apply ..... 1 command" },
  { isPrompt: false, text: "uptime .............. 99.9%" },
  { isPrompt: false, text: "manual steps ........ 0" },
];

const terminalBody = document.getElementById("terminalBody");
const terminalTyping = document.getElementById("terminalTyping");
const typingMark = document.getElementById("typingMark");
const typingText = document.getElementById("typingText");

let lineIdx = 0;
let charIdx = 0;

function tick() {
  if (lineIdx >= TERMINAL_LINES.length) {
    setTimeout(() => {
      terminalBody.querySelectorAll(".term-line").forEach((n) => n.remove());
      lineIdx = 0;
      charIdx = 0;
      setTimeout(tick, 250);
    }, 2600);
    return;
  }

  const line = TERMINAL_LINES[lineIdx];
  if (charIdx >= line.text.length) {
    const div = document.createElement("div");
    div.className = "term-line";
    if (line.isPrompt) {
      div.innerHTML = `<span class="term-prompt">$</span> ${line.text}`;
    } else {
      div.className += " term-output";
      div.textContent = line.text;
    }
    terminalBody.insertBefore(div, terminalTyping);
    lineIdx += 1;
    charIdx = 0;
    typingMark.textContent = "";
    typingText.textContent = "";
    setTimeout(tick, line.isPrompt ? 300 : 180);
    return;
  }

  charIdx += 1;
  const isOutput = !line.isPrompt;
  typingMark.textContent = isOutput ? "" : "$";
  typingText.textContent = line.text.slice(0, charIdx);
  typingText.className = isOutput ? "term-output-indent" : "";
  setTimeout(tick, line.isPrompt ? 55 : 16);
}

tick();

// ---------- timeline fade-in ----------
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
document.querySelectorAll("[data-fade]").forEach((el) => observer.observe(el));

// ---------- lightbox ----------
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");

function openLightbox(src) {
  lightboxImg.src = src;
  lightbox.hidden = false;
}
function closeLightbox() {
  lightbox.hidden = true;
  lightboxImg.src = "";
}

document.querySelectorAll("[data-lightbox]").forEach((el) => {
  el.addEventListener("click", () => openLightbox(el.dataset.lightbox));
});
lightbox.addEventListener("click", closeLightbox);
lightboxImg.addEventListener("click", (e) => e.stopPropagation());
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
});

// ---------- achievement toast ----------
const achievementEl = document.getElementById("achievement");
const achievementText = document.getElementById("achievementText");
let achievementTimer = null;

function showAchievement(msg) {
  achievementText.textContent = msg;
  clearTimeout(achievementTimer);
  achievementEl.classList.remove("show");
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      achievementEl.classList.add("show");
    });
  });
  achievementTimer = setTimeout(() => { achievementEl.classList.remove("show"); }, 2600);
}

// ---------- copy email ----------
const copyBtn = document.getElementById("copyEmailBtn");
let copyTimer = null;

copyBtn.addEventListener("click", () => {
  const email = "barvaliyaneel1@gmail.com";
  if (navigator.clipboard) navigator.clipboard.writeText(email).catch(() => {});
  copyBtn.textContent = "Copied ✓";
  clearTimeout(copyTimer);
  copyTimer = setTimeout(() => { copyBtn.textContent = "Copy Email"; }, 1600);
  showAchievement("Email copied!");
});

// ---------- resume download acks ----------
document.querySelectorAll(".resume-link").forEach((a) => {
  a.addEventListener("click", () => showAchievement(a.dataset.ack));
});

// ---------- repo hover cursor ----------
const repoCursor = document.getElementById("repoCursor");

document.querySelectorAll(".project-repo-link").forEach((link) => {
  link.addEventListener("mouseenter", () => repoCursor.classList.add("show"));
  link.addEventListener("mouseleave", () => repoCursor.classList.remove("show"));
  link.addEventListener("mousemove", (e) => {
    repoCursor.style.left = e.clientX + "px";
    repoCursor.style.top = e.clientY + "px";
  });
});
