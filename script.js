const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = Number(entry.target.dataset.delay || 0);
      setTimeout(() => entry.target.classList.add("visible"), delay);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

function revealTargetAndNeighbors(target) {
  if (!target) return;
  target.classList.add("visible");
  const parentGrid = target.closest(".feature-grid");
  if (parentGrid) {
    parentGrid.querySelectorAll(".reveal").forEach(el => el.classList.add("visible"));
  }
}

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// Immediately reveal anchor targets (and feature cards) on direct hash navigation.
function handleHashReveal() {
  if (!location.hash) return;
  const target = document.querySelector(location.hash);
  if (target) {
    revealTargetAndNeighbors(target);
    if (target.classList.contains("reveal")) {
      target.classList.add("visible");
    }
  }
}
window.addEventListener("hashchange", handleHashReveal);
document.addEventListener("DOMContentLoaded", handleHashReveal);

const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox.querySelector("img");
document.querySelectorAll(".screen-card, .card-media").forEach(card => {
  card.addEventListener("click", () => {
    const fullSrc = card.dataset.full || card.querySelector("img")?.src;
    if (!fullSrc) return;
    lightboxImage.src = fullSrc;
    lightboxImage.alt = card.querySelector("img")?.alt || "Expanded app screenshot";
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
  });
});
function closeLightbox() {
  lightbox.classList.remove("open");
  document.body.style.overflow = "";
}
lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeLightbox(); });

// Gentle pointer parallax for the decorative hero artwork.
const heroArt = document.querySelector(".hero-art");
if (heroArt && matchMedia("(pointer:fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  heroArt.addEventListener("pointermove", e => {
    const rect = heroArt.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - .5;
    const y = (e.clientY - rect.top) / rect.height - .5;
    heroArt.style.setProperty("--px", `${x * 9}px`);
    heroArt.style.setProperty("--py", `${y * 9}px`);
    heroArt.querySelector(".phone-frame").style.marginLeft = `var(--px)`;
    heroArt.querySelector(".phone-frame").style.marginTop = `var(--py)`;
  });
  heroArt.addEventListener("pointerleave", () => {
    heroArt.querySelector(".phone-frame").style.margin = "0";
  });
}

// Docs dropdown toggle
const dropdown = document.querySelector(".nav-dropdown");
if (dropdown) {
  const toggle = dropdown.querySelector(".dropdown-toggle");
  toggle.addEventListener("click", e => {
    e.stopPropagation();
    const isOpen = dropdown.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
  document.addEventListener("click", () => {
    dropdown.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      dropdown.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}
