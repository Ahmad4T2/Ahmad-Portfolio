// ===== TYPING ANIMATION =====
const texts = [
  "Graphic Designer",
  "Social Media Marketer",
  "YouTube Automation Expert",
  "Video Editor",
  "Digital Marketer",
  "Self-Made Hustler"
];
 
let textIndex = 0, charIndex = 0, isDeleting = false;
const typedEl = document.getElementById("typedText");
 
function type() {
  const current = texts[textIndex];
  if (isDeleting) {
    typedEl.textContent = current.substring(0, charIndex--);
  } else {
    typedEl.textContent = current.substring(0, charIndex++);
  }
 
  let delay = isDeleting ? 60 : 100;
 
  if (!isDeleting && charIndex === current.length + 1) {
    delay = 1800;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    textIndex = (textIndex + 1) % texts.length;
    delay = 400;
  }
 
  setTimeout(type, delay);
}
type();
 
// ===== NAVBAR SCROLL =====
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 50);
});
 
// ===== HAMBURGER MENU =====
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
 
hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navLinks.classList.toggle("open");
});
 
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navLinks.classList.remove("open");
  });
});
 
// ===== SCROLL FADE-UP ANIMATION =====
const fadeEls = document.querySelectorAll(".fade-up");
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add("visible");
      }, i * 80);
    }
  });
}, { threshold: 0.1 });
 
fadeEls.forEach(el => observer.observe(el));
 
// ===== SKILL BAR ANIMATION =====
const skillFills = document.querySelectorAll(".skill-fill");
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const width = entry.target.getAttribute("data-width");
      entry.target.style.width = width + "%";
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });
 
skillFills.forEach(fill => skillObserver.observe(fill));
 
// ===== ACTIVE NAV LINK ON SCROLL =====
const sections = document.querySelectorAll("section[id]");
window.addEventListener("scroll", () => {
  let scrollY = window.pageYOffset;
  sections.forEach(section => {
    const sTop = section.offsetTop - 100;
    const sHeight = section.offsetHeight;
    const id = section.getAttribute("id");
    const link = document.querySelector(`.nav-links a[href="#${id}"]`);
    if (link) {
      if (scrollY >= sTop && scrollY < sTop + sHeight) {
        document.querySelectorAll(".nav-links a").forEach(a => a.style.color = "");
        link.style.color = "#0ef";
      }
    }
  });
});
 
// ===== CONTACT FORM =====
function sendMessage(e) {
  e.preventDefault();
  const btn = e.target.querySelector("button[type='submit']");
  const original = btn.innerHTML;
  btn.innerHTML = '<i class="fa fa-check"></i> Message Sent!';
  btn.style.background = "#00c896";
  btn.disabled = true;
  setTimeout(() => {
    btn.innerHTML = original;
    btn.style.background = "";
    btn.disabled = false;
    e.target.reset();
  }, 3000);
}
 
// ===== SMOOTH SCROLL FOR BTNS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});