// Activa las animaciones solo cuando hay JS disponible
document.documentElement.classList.add("js");

// ---------- Animaciones de aparición al hacer scroll ----------
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
);

document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 70}ms`;
  observer.observe(el);
});

// ---------- Menú desplegable ----------
const menuToggle = document.querySelector(".menu-toggle");
const menuPanel = document.getElementById("menuPanel");

menuToggle.addEventListener("click", () => {
  const open = menuPanel.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});

menuPanel.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    menuPanel.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  })
);

// ---------- Lookbook: arrastrar para desplazar ----------
const scroller = document.getElementById("lookbookScroll");
let isDown = false, startX = 0, startScroll = 0;

scroller.addEventListener("pointerdown", (e) => {
  isDown = true;
  startX = e.clientX;
  startScroll = scroller.scrollLeft;
  scroller.setPointerCapture(e.pointerId);
});
scroller.addEventListener("pointermove", (e) => {
  if (!isDown) return;
  scroller.scrollLeft = startScroll - (e.clientX - startX);
});
["pointerup", "pointercancel"].forEach((ev) =>
  scroller.addEventListener(ev, () => { isDown = false; })
);
