// ===== LIGHTBOX =====
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
const lbCounter = document.getElementById("lbCounter");
 
// Collect all gallery images
const galleryItems = document.querySelectorAll(".gallery-item img");
const images = Array.from(galleryItems).map(img => ({
  src: img.src,
  alt: img.alt
}));
 
let currentIndex = 0;
 
function openLightbox(index) {
  currentIndex = index;
  updateLightbox();
  lightbox.classList.add("active");
  document.body.style.overflow = "hidden";
}
 
function closeLightbox() {
  lightbox.classList.remove("active");
  document.body.style.overflow = "";
}
 
function closeLightboxOutside(e) {
  if (e.target === lightbox) closeLightbox();
}
 
function changeImage(dir) {
  currentIndex = (currentIndex + dir + images.length) % images.length;
  updateLightbox();
}
 
function updateLightbox() {
  lbImg.style.opacity = "0";
  setTimeout(() => {
    lbImg.src = images[currentIndex].src;
    lbImg.alt = images[currentIndex].alt;
    lbCounter.textContent = `${currentIndex + 1} / ${images.length}`;
    lbImg.style.opacity = "1";
  }, 150);
  lbImg.style.transition = "opacity 0.15s ease";
}
 
// Keyboard navigation
document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("active")) return;
  if (e.key === "ArrowRight") changeImage(1);
  if (e.key === "ArrowLeft") changeImage(-1);
  if (e.key === "Escape") closeLightbox();
});
 
// ===== GALLERY FADE-IN ANIMATION =====
const galleryEls = document.querySelectorAll(".gallery-item");
const obs = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }, i * 60);
      obs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
 
galleryEls.forEach(el => {
  el.style.opacity = "0";
  el.style.transform = "translateY(20px)";
  el.style.transition = "opacity 0.5s ease, transform 0.5s ease";
  obs.observe(el);
});