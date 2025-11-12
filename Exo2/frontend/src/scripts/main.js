(function () {
  "use strict";
  const indicator = document.querySelector(".nav__indicator");
  const links = Array.from(document.querySelectorAll(".nav__link"));
  const sections = links
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  // Active link on scroll
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = "#" + entry.target.id;
          links.forEach((l) =>
            l.classList.toggle("is-active", l.getAttribute("href") === id)
          );
          // simple indicator width/position
          const active = document.querySelector(".nav__link.is-active");
          if (active && indicator) {
            indicator.style.width = `${active.offsetWidth}px`;
            indicator.style.transform = `translateX(${active.offsetLeft}px)`;
          }
        }
      });
    },
    { threshold: 0.3 }
  );
  sections.forEach((s) => s && io.observe(s));

  // Carousel controls and keyboard
  function setupCarousel(root) {
    const viewport = root.querySelector(".carousel__viewport");
    const track = root.querySelector(".carousel__track");
    const prev = root.querySelector(".carousel__control--prev");
    const next = root.querySelector(".carousel__control--next");
    if (!viewport || !track) return;

    const cardWidth = () =>
      track.querySelector(".card")?.getBoundingClientRect().width || 260;
    const scrollByCard = (dir) =>
      viewport.scrollBy({ left: dir * (cardWidth() + 16), behavior: "smooth" });

    if (prev && next) {
      prev.hidden = false;
      next.hidden = false;
      prev.addEventListener("click", () => scrollByCard(-1));
      next.addEventListener("click", () => scrollByCard(1));
    }

    viewport.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        scrollByCard(1);
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        scrollByCard(-1);
      }
    });
  }

  document.querySelectorAll(".carousel").forEach(setupCarousel);
})();
