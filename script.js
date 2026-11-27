"use strict";

/* ==========================================================
   1. EDIT ME: settings and project data
   ========================================================== */
const CV_PATH = "Son-Chomraoen-CV.pdf";   // Path or URL of your CV file
const CV_FILENAME = "Son-Chomraoen-CV.pdf";
// Profile photo, embedded so the site stays at exactly 3 files.
// To change it: replace this value with a data URI, or a path such as "photo.jpg".
const PROFILE_PHOTO = "data:image/jpeg;base64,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";
const CONTACT_EMAIL = "sonchomraoen@gmail.com"; // Receives messages from the contact form

// Leave `demo` empty ("") until you have a live link; the button then shows as unavailable.
// Logos shown on project technology tags (names must match the tech list below)
const TECH_ICONS = {
  "HTML": "devicon-html5-plain colored", "CSS": "devicon-css3-plain colored",
  "JavaScript": "devicon-javascript-plain colored", "Bootstrap": "devicon-bootstrap-plain colored",
  "React": "devicon-react-original colored", "Git": "devicon-git-plain colored",
  "Java": "devicon-java-plain colored", "Docker": "devicon-docker-plain colored"
};

const projects = [
  {
    title: "TechStore E-Commerce Website",
    role: "Frontend Web Developer",
    icon: "fa-solid fa-cart-shopping",
    imageNote: "Project image placeholder",
    image: "", // Screenshot path or URL, e.g. "techstore.png" (leave "" to show the placeholder)
    features: ["Responsive e-commerce website."],
    tech: ["HTML", "CSS", "JavaScript", "Bootstrap", "React"],
    demo: "",
    github: "https://github.com/SONCHOMRAOEN"
  },
  {
    title: "Next Project",
    role: "Your role here",
    icon: "fa-solid fa-laptop-code",
    imageNote: "Placeholder: replace or delete this card",
    image: "",
    features: ["Describe a key feature of your next project."],
    tech: ["Add technologies"],
    demo: "",
    github: "https://github.com/SONCHOMRAOEN",
    placeholder: true
  }
];

/* ==========================================================
   2. Helpers
   ========================================================== */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const scrollBehavior = reduceMotion ? "auto" : "smooth";

/* ==========================================================
   3. Render project cards from the data above
   ========================================================== */
function projectCard(p) {
  const demoBtn = p.demo
    ? `<a class="btn btn-primary" href="${p.demo}" target="_blank" rel="noopener"><i class="fa-solid fa-arrow-up-right-from-square"></i> Live Demo</a>`
    : `<span class="btn btn-primary" role="link" aria-disabled="true" title="Add your demo URL in script.js"><i class="fa-solid fa-arrow-up-right-from-square"></i> Live Demo</span>`;
  return `
    <article class="card project reveal${p.placeholder ? " is-placeholder" : ""}">
      <div class="project-top">${p.image ? `<img src="${p.image}" alt="${p.title} screenshot" loading="lazy">` : `<i class="${p.icon}" aria-hidden="true"></i><small>${p.imageNote}</small>`}</div>
      <div class="project-body">
        ${p.placeholder ? '<span class="tag">Placeholder</span>' : ""}
        <h3>${p.title}</h3>
        <p class="role">Role: ${p.role}</p>
        <ul class="bullets">${p.features.map(f => `<li>${f}</li>`).join("")}</ul>
        <ul class="chips" aria-label="Technologies">${p.tech.map(t => `<li>${TECH_ICONS[t] ? `<i class="${TECH_ICONS[t]}" aria-hidden="true"></i>` : ""}${t}</li>`).join("")}</ul>
        <div class="project-actions">
          ${demoBtn}
          <a class="btn btn-outline" href="${p.github}" target="_blank" rel="noopener"><i class="fa-brands fa-github"></i> GitHub</a>
        </div>
      </div>
    </article>`;
}
function renderProjects() {
  $("#projectsGrid").innerHTML = projects.map(projectCard).join("");
}

/* ==========================================================
   4. Navbar: mobile menu, smooth scrolling, sticky style
   ========================================================== */
const navbar = $("#navbar");
const navLinks = $("#navLinks");
const menuBtn = $("#menuBtn");

function setMenu(open) {
  navLinks.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  menuBtn.innerHTML = `<i class="fa-solid ${open ? "fa-xmark" : "fa-bars"}"></i>`;
}
function initNavbar() {
  menuBtn.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));
  document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
  document.addEventListener("click", e => { if (!navbar.contains(e.target)) setMenu(false); });

  // Smooth scroll for every in-page link, then close the mobile menu
  $$('a[href^="#"]').forEach(a => {
    a.addEventListener("click", e => {
      const id = a.getAttribute("href");
      if (id.length < 2) return;
      const target = $(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: scrollBehavior, block: "start" });
      history.replaceState(null, "", id);
      setMenu(false);
    });
  });
}

/* ==========================================================
   5. Scroll behaviour: navbar shadow and back-to-top button
   ========================================================== */
function initScrollUI() {
  const toTop = $("#toTop");
  const update = () => {
    navbar.classList.toggle("scrolled", window.scrollY > 10);
    toTop.classList.toggle("show", window.scrollY > 600);
    // Scroll progress bar
    const max = document.documentElement.scrollHeight - window.innerHeight;
    $("#progress").style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
  };
  window.addEventListener("scroll", update, { passive: true });
  update();
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: scrollBehavior }));
}

/* ==========================================================
   6. Active navigation link (IntersectionObserver)
   ========================================================== */
function initActiveLink() {
  const spy = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      $$(".nav-link").forEach(l => l.classList.remove("active"));
      const link = $(`.nav-link[href="#${entry.target.id}"]`);
      if (link) link.classList.add("active");
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  $$("main section[id]").forEach(s => spy.observe(s));
}

/* ==========================================================
   7. Scroll reveal animations (IntersectionObserver)
   ========================================================== */
function initReveal() {
  const items = $$(".reveal");
  if (!("IntersectionObserver" in window) || reduceMotion) {
    items.forEach(el => el.classList.add("visible"));
    return;
  }
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  items.forEach(el => io.observe(el));
}

/* ==========================================================
   8. Download CV button
   ========================================================== */
function initCv() {
  const link = $("#downloadCv");
  link.setAttribute("href", CV_PATH);
  link.setAttribute("download", CV_FILENAME);
}

/* ==========================================================
   9. Dark / light theme (choice is remembered when possible)
   ========================================================== */
function applyTheme(theme) {
  const btn = $("#themeToggle");
  const dark = theme === "dark";
  document.documentElement.setAttribute("data-theme", theme);
  btn.innerHTML = `<i class="fa-solid ${dark ? "fa-sun" : "fa-moon"}"></i>`;
  btn.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  $('meta[name="theme-color"]').setAttribute("content", dark ? "#0a1226" : "#f6f8fd");
}
function initTheme() {
  let saved = "dark";
  try { saved = localStorage.getItem("theme") || "dark"; } catch (e) { /* storage blocked */ }
  applyTheme(saved);
  $("#themeToggle").addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem("theme", next); } catch (e) { /* ignore */ }
  });
}

/* ==========================================================
   10. Contact form validation and feedback
   ========================================================== */
const rules = {
  name: v => v.trim().length >= 2 ? "" : "Enter your name (at least 2 characters).",
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : "Enter a valid email address, like name@example.com.",
  subject: v => v.trim().length >= 3 ? "" : "Enter a subject (at least 3 characters).",
  message: v => v.trim().length >= 10 ? "" : "Write a message of at least 10 characters."
};

function initForm() {
  const form = $("#contactForm");
  const statusEl = $("#formStatus");

  // Validate one field and show or clear its error message
  function validate(name) {
    const input = form.elements[name];
    const error = rules[name](input.value);
    $(`#${name}Err`).textContent = error;
    input.closest(".field").classList.toggle("invalid", Boolean(error));
    input.setAttribute("aria-invalid", String(Boolean(error)));
    return !error;
  }

  Object.keys(rules).forEach(name => {
    const input = form.elements[name];
    input.addEventListener("blur", () => validate(name));
    input.addEventListener("input", () => {
      if (input.closest(".field").classList.contains("invalid")) validate(name);
    });
  });

  form.addEventListener("submit", e => {
    e.preventDefault();
    statusEl.className = "status";
    const allValid = Object.keys(rules).map(validate).every(Boolean);
    if (!allValid) {
      statusEl.classList.add("bad");
      statusEl.textContent = "Some fields need attention. Fix the errors above and send again.";
      $(".field.invalid input, .field.invalid textarea", form).focus();
      return;
    }
    // No backend: open the visitor's email app with the message pre-filled
    const { name, email, subject, message } = form.elements;
    const body = `${message.value.trim()}\n\nFrom: ${name.value.trim()} (${email.value.trim()})`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject.value.trim())}&body=${encodeURIComponent(body)}`;
    statusEl.classList.add("ok");
    statusEl.textContent = "Thank you! Your email app should open with the message ready to send.";
    form.reset();
  });
}

/* ==========================================================
   10b. Motion extras: typing role, card spotlight, stagger
   ========================================================== */
function initTyping() {
  const el = $("#typed");
  if (!el || reduceMotion) return;
  const roles = ["Web Developer", "Frontend Developer", "IT Student"];
  let r = 0, c = roles[0].length, deleting = true;
  (function tick() {
    const word = roles[r];
    c += deleting ? -1 : 1;
    el.textContent = word.slice(0, c);
    let delay = deleting ? 45 : 90;
    if (!deleting && c === word.length) { deleting = true; delay = 1800; }
    else if (deleting && c === 0) { deleting = false; r = (r + 1) % roles.length; delay = 300; }
    setTimeout(tick, delay);
  })();
  // Start after the first role has been shown for a moment
  el.textContent = roles[0];
}
function initSpotlight() {
  $$(".card").forEach(card => card.addEventListener("pointermove", e => {
    const b = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - b.left}px`);
    card.style.setProperty("--my", `${e.clientY - b.top}px`);
  }));
}
function initStagger() {
  $$(".skills-grid, .projects-grid").forEach(grid =>
    [...grid.children].forEach((child, i) => child.style.setProperty("--i", i)));
  $$(".chips").forEach(ul => [...ul.children].forEach((li, k) => li.style.setProperty("--k", k)));
}

/* ==========================================================
   11. Init
   ========================================================== */
$("#year").textContent = new Date().getFullYear();
renderProjects();
initStagger();
initSpotlight();
setTimeout(initTyping, 2200);
initNavbar();
initScrollUI();
initActiveLink();
initReveal();
initCv();
$("#profilePhoto").src = PROFILE_PHOTO;
initTheme();
initForm();