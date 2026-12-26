window.App = (() => {
  let revealObserver;

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;");
  }

  function renderGuitars() {
    const grid = document.getElementById("guitarGrid");
    if (!grid) return;
    grid.innerHTML = window.SITE_DATA.guitars.map((guitar) => `
      <article class="guitar-card reveal${guitar.status === "goal" ? " goal" : ""}">
        <div class="guitar-visual">
          <div class="guitar-silhouette" aria-hidden="true"></div>
        </div>
        <div class="guitar-info">
          <span class="guitar-status">${escapeHtml(guitar.statusLabel)}</span>
          <h3>${escapeHtml(guitar.model)}</h3>
          ${guitar.targetAmount ? `<span class="target">${escapeHtml(guitar.targetAmount)}</span>` : ""}
          <p>${escapeHtml(guitar.description)}</p>
        </div>
      </article>
    `).join("");
  }

  function renderTreasury() {
    const grid = document.getElementById("treasuryGrid");
    if (!grid) return;
    grid.innerHTML = window.SITE_DATA.achievements.map((item) => `
      <article class="treasury-card reveal${item.achieved ? "" : " goal"}">
        <div class="achievement-icon"><span>${escapeHtml(item.icon)}</span></div>
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.description)}</p>
        <div class="achievement-meta">
          <span>${escapeHtml(item.category)}</span>
          <strong>${item.achieved ? "ACHIEVED" : "LONG-TERM GOAL"}</strong>
        </div>
      </article>
    `).join("");
  }

  function observeReveals() {
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(".reveal").forEach((element) => element.classList.add("visible"));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
    }
    document.querySelectorAll(".reveal:not(.visible)").forEach((element) => revealObserver.observe(element));
  }

  function bindNavigation() {
    const toggle = document.querySelector(".menu-toggle");
    const nav = document.getElementById("mainNav");
    const mobileQuery = window.matchMedia("(max-width: 760px)");

    const syncNavInert = () => {
      const open = nav.classList.contains("open");
      nav.inert = mobileQuery.matches && !open;
    };

    toggle?.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      toggle.setAttribute("aria-label", open ? "메뉴 열기" : "메뉴 닫기");
      nav.classList.toggle("open", !open);
      document.body.classList.toggle("menu-open", !open);
      syncNavInert();
    });

    document.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        toggle?.setAttribute("aria-expanded", "false");
        toggle?.setAttribute("aria-label", "메뉴 열기");
        nav.classList.remove("open");
        document.body.classList.remove("menu-open");
        syncNavInert();
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("open")) {
        toggle?.setAttribute("aria-expanded", "false");
        toggle?.setAttribute("aria-label", "메뉴 열기");
        nav.classList.remove("open");
        document.body.classList.remove("menu-open");
        syncNavInert();
        toggle?.focus();
      }
    });

    mobileQuery.addEventListener?.("change", () => {
      if (!mobileQuery.matches) {
        toggle?.setAttribute("aria-expanded", "false");
        toggle?.setAttribute("aria-label", "메뉴 열기");
        nav.classList.remove("open");
        document.body.classList.remove("menu-open");
      }
      syncNavInert();
    });
    syncNavInert();
  }

  function updateActiveNavigation() {
    const sections = [...document.querySelectorAll("main section[id]")];
    const links = [...document.querySelectorAll(".nav-link")];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      });
    }, { rootMargin: "-35% 0px -55%", threshold: 0 });
    sections.forEach((section) => observer.observe(section));
  }

  function updateScrollEffects() {
    const header = document.querySelector(".site-header");
    const progress = document.getElementById("scrollProgress");
    const update = () => {
      header.classList.toggle("scrolled", window.scrollY > 30);
      const height = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = `${height > 0 ? (window.scrollY / height) * 100 : 0}%`;
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  function updateDate() {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    document.getElementById("archiveDate").textContent = `${year}.${month}.${day}`;
  }

  function init() {
    renderGuitars();
    renderTreasury();
    bindNavigation();
    updateScrollEffects();
    updateActiveNavigation();
    updateDate();
    observeReveals();
    window.QuoteArchive?.init();
    window.MetalPlayer?.init();
  }

  return { init, observeReveals };
})();

document.addEventListener("DOMContentLoaded", window.App.init);
