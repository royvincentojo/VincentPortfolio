// Typing effect
const roles = [
  "BSIT Student @ New Era University",
  "Java Developer (in progress)",
  "Database Enthusiast — SQL & NoSQL",
  "Oracle Cloud Certified",
  "NC II — Computer System Servicing",
];
const typedEl = document.getElementById("typed");
let r = 0, c = 0, deleting = false;
function type() {
  const word = roles[r];
  typedEl.textContent = word.slice(0, c);
  if (!deleting && c < word.length) c++;
  else if (deleting && c > 0) c--;
  else if (!deleting) { deleting = true; return setTimeout(type, 1600); }
  else { deleting = false; r = (r + 1) % roles.length; }
  setTimeout(type, deleting ? 35 : 70);
}
type();

// Nav: scroll state, mobile menu, active link
const nav = document.getElementById("nav");
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const toTop = document.getElementById("toTop");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  menuBtn.classList.toggle("open");
});
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn.classList.remove("open");
  })
);

const sections = [...document.querySelectorAll("main section[id]")];
window.addEventListener("scroll", () => {
  const y = window.scrollY;
  nav.classList.toggle("scrolled", y > 30);
  toTop.classList.toggle("show", y > 600);
  let current = "";
  sections.forEach((s) => { if (y >= s.offsetTop - 140) current = s.id; });
  navLinks.querySelectorAll("a").forEach((a) =>
    a.classList.toggle("active", a.getAttribute("href") === "#" + current)
  );
});
toTop.addEventListener("click", () => window.scrollTo({ top: 0 }));

// Reveal on scroll + counters
function animateCount(el) {
  const target = +el.dataset.count;
  const start = target > 100 ? target - 40 : 0;
  const dur = 1200, t0 = performance.now();
  const step = (t) => {
    const p = Math.min((t - t0) / dur, 1);
    el.textContent = Math.round(start + (target - start) * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      setTimeout(() => el.classList.add("show"), (el.dataset.delay || 0) * 1);
      el.querySelectorAll("[data-count]").forEach(animateCount);
      io.unobserve(el);
    });
  },
  { threshold: 0.12 }
);
// stagger siblings
document.querySelectorAll(".reveal").forEach((el) => {
  const sibs = [...el.parentElement.children].filter((n) => n.classList.contains("reveal"));
  el.dataset.delay = sibs.indexOf(el) * 80;
  io.observe(el);
});

document.getElementById("year").textContent = new Date().getFullYear();
