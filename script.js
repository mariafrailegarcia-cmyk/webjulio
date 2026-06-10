// ---------- Carrusel del hero ----------
const hero = document.getElementById("hero");
const slides = hero.querySelectorAll(".slide");
const dots = hero.querySelectorAll(".dot");
const nextBtn = hero.querySelector(".hero-next");
const pauseBtn = hero.querySelector(".hero-pause");

let current = 0;
let playing = true;
let timer = null;

function goTo(index) {
  slides[current].classList.remove("active");
  dots[current].classList.remove("active");
  current = (index + slides.length) % slides.length;
  slides[current].classList.add("active");
  dots[current].classList.add("active");
  hero.dataset.slide = current;
}

function startAutoplay() {
  timer = setInterval(() => goTo(current + 1), 5000);
}
function stopAutoplay() {
  clearInterval(timer);
}

nextBtn.addEventListener("click", () => {
  goTo(current + 1);
  if (playing) { stopAutoplay(); startAutoplay(); }
});

dots.forEach((dot) =>
  dot.addEventListener("click", () => {
    goTo(Number(dot.dataset.slide));
    if (playing) { stopAutoplay(); startAutoplay(); }
  })
);

pauseBtn.addEventListener("click", () => {
  playing = !playing;
  if (playing) {
    startAutoplay();
    pauseBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 5v14M15 5v14"/></svg>';
    pauseBtn.setAttribute("aria-label", "Pausar carrusel");
  } else {
    stopAutoplay();
    pauseBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M8 5v14l11-7z"/></svg>';
    pauseBtn.setAttribute("aria-label", "Reanudar carrusel");
  }
});

startAutoplay();

// ---------- Pestañas Novedades / Iconos ----------
const tabs = document.querySelectorAll(".tab");
const grids = {
  novedades: document.getElementById("grid-novedades"),
  iconos: document.getElementById("grid-iconos"),
};

tabs.forEach((tab) =>
  tab.addEventListener("click", () => {
    tabs.forEach((t) => {
      t.classList.remove("active");
      t.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    Object.values(grids).forEach((g) => g.classList.add("hidden"));
    grids[tab.dataset.tab].classList.remove("hidden");
  })
);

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
