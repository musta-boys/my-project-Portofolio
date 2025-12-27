// ================= PARTICLES =================
particlesJS("particles-js", {
  particles: {
    number: { value: 40 },
    color: { value: "#00bcd4" },
    opacity: { value: 0.3 },
    size: { value: 3 },
    move: { enable: true, speed: 1.5 },
  },
});

// ================= MENU MOBILE =================
const hamburger = document.querySelector(".hamburger");
const nav = document.querySelector(".nav-links");

hamburger?.addEventListener("click", () => {
  nav.classList.toggle("active");
});

// ================= PORTFOLIO FILTER =================
const filterBtns = document.querySelectorAll(".filter-btn");
const items = document.querySelectorAll(".portfolio-item");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelector(".filter-btn.active")?.classList.remove("active");
    btn.classList.add("active");

    const filter = btn.dataset.filter;

    items.forEach((item) => {
      item.style.display =
        filter === "all" || item.dataset.category === filter ? "block" : "none";
    });
  });
});

// ================= HEADER SCROLL =================
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 50);
});
