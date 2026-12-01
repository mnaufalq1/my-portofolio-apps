/**
 * UI Effects: Custom Trailing Cursor & Scroll Intersection Observer
 */

export function initCustomCursor() {
  const dot = document.querySelector(".custom-cursor-dot");
  const circle = document.querySelector(".custom-cursor-circle");
  if (!dot || !circle) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let circleX = mouseX;
  let circleY = mouseY;

  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = `${mouseX}px`;
    dot.style.top = `${mouseY}px`;
  });

  function animateCursor() {
    const lerpRatio = 0.16;
    circleX += (mouseX - circleX) * lerpRatio;
    circleY += (mouseY - circleY) * lerpRatio;
    circle.style.left = `${circleX}px`;
    circle.style.top = `${circleY}px`;
    requestAnimationFrame(animateCursor);
  }

  animateCursor();

  const interactiveSelectors = [
    "a",
    "button",
    ".project-card",
    ".theme-toggle-btn",
    ".lang-toggle-btn",
    ".cmd-trigger-btn",
    ".bg-hud-pill",
    ".bg-hud-menu-item",
    "input",
    "textarea",
    ".social-icon-btn",
    ".cmd-item",
    ".manage-works-btn",
    ".editor-btn"
  ].join(", ");

  document.addEventListener("mouseover", (e) => {
    if (e.target.closest(interactiveSelectors)) {
      document.body.classList.add("hover-link");
    }
  });

  document.addEventListener("mouseout", (e) => {
    if (!e.target.closest(interactiveSelectors)) {
      document.body.classList.remove("hover-link");
    }
  });
}

export function initScrollAnimations() {
  const revealElements = document.querySelectorAll(".scroll-reveal");

  if (!("IntersectionObserver" in window)) {
    revealElements.forEach((el) => el.classList.add("is-revealed"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          obs.unobserve(entry.target);
        }
      });
    },
    {
      root: null,
      rootMargin: "0px 0px -40px 0px",
      threshold: 0.12
    }
  );

  revealElements.forEach((el) => observer.observe(el));
}

