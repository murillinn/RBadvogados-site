// =========================
// Helpers
// =========================
const $ = (id) => document.getElementById(id);

function setYear() {
  const yearEl = $("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}

// =========================
// Hambúrguer (todas as páginas)
// =========================
function initHamburgerMenu() {
  const header = document.querySelector("header#site-header") || document.querySelector("header");
  const btn = document.querySelector(".nav-toggle");
  if (!header || !btn) return;

  const navId = btn.getAttribute("aria-controls");
  const nav = navId ? document.getElementById(navId) : null;
  if (!nav) return;

  const overlay = header.querySelector("[data-nav-overlay]");

  const syncHeaderHeight = () => {
    const h = Math.max(56, header.offsetHeight || 76);
    document.documentElement.style.setProperty("--header-h", `${h}px`);
  };
  syncHeaderHeight();
  window.addEventListener("resize", syncHeaderHeight);

  const close = () => {
    header.classList.remove("nav-open");
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-label", "Abrir menu");
    document.body.classList.remove("nav-lock");
  };

  const open = () => {
    header.classList.add("nav-open");
    btn.setAttribute("aria-expanded", "true");
    btn.setAttribute("aria-label", "Fechar menu");
    document.body.classList.add("nav-lock");
  };

  btn.addEventListener("click", (e) => {
    e.preventDefault();
    const isOpen = header.classList.contains("nav-open");
    isOpen ? close() : open();
  });

  // Fecha ao clicar em link dentro do menu
  nav.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (!a) return;
    close();
  });

  // Fecha clicando no overlay
  if (overlay) {
    overlay.addEventListener("click", () => close());
  }

  // Fecha no ESC
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });

  // Se voltou pro desktop, garante fechado
  window.addEventListener("resize", () => {
    if (window.matchMedia("(min-width: 993px)").matches) close();
  });
}

// =========================
// Smooth scroll (somente âncoras locais)
// =========================
function initSmoothScroll() {
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;

    const href = a.getAttribute("href");
    if (!href || href === "#" || href.length < 2) return;

    const target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();
    const headerH = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--header-h") || "76", 10);
    const y = target.getBoundingClientRect().top + window.scrollY - (headerH + 10);

    window.scrollTo({ top: y, behavior: "smooth" });
  });
}

// =========================
// Nav active (seções locais)
// =========================
function initNavActive() {
  const links = Array.from(document.querySelectorAll('.nav-list a[href^="#"]'))
    .filter(a => (a.getAttribute("href") || "").length > 1);

  const items = links
    .map(a => {
      const id = a.getAttribute("href");
      const sec = document.querySelector(id);
      return sec ? { a, sec } : null;
    })
    .filter(Boolean);

  if (!items.length) return;

  const onScroll = () => {
    const headerH = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--header-h") || "76", 10);
    const y = window.scrollY + headerH + 40;

    let current = items[0];
    for (const it of items) {
      if (it.sec.offsetTop <= y) current = it;
    }

    // não mexe no link que já tem aria-current="page" (ex.: "Tributário" na própria página)
    items.forEach(({ a }) => {
      if (a.hasAttribute("aria-current")) return;
      a.classList.remove("active");
    });

    if (current && !current.a.hasAttribute("aria-current")) {
      current.a.classList.add("active");
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

// =========================
// Boot
// =========================
document.addEventListener("DOMContentLoaded", () => {
  setYear();
  initHamburgerMenu();
  initSmoothScroll();
  initNavActive();
});
