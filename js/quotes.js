window.QuoteArchive = (() => {
  const state = { quotes: [], category: "all", lastIndex: -1 };

  const escapeHtml = (value) => String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

  function init() {
    state.quotes = window.SITE_DATA.quotes;
    renderGrid();
    window.App?.observeReveals();
    bindControls();
    revealRandom();
  }

  function getVisibleQuotes() {
    return state.category === "all"
      ? state.quotes
      : state.quotes.filter((item) => item.category === state.category);
  }

  function renderGrid() {
    const grid = document.getElementById("quoteGrid");
    if (!grid) return;
    grid.innerHTML = getVisibleQuotes().map((item) => `
      <article class="quote-card reveal${item.featured ? " featured" : ""}">
        <span class="quote-card-category">${escapeHtml(item.categoryLabel)}</span>
        <blockquote>“${escapeHtml(item.quote)}”</blockquote>
        <p>${escapeHtml(item.description)}</p>
      </article>
    `).join("");
  }

  function revealRandom() {
    const visible = getVisibleQuotes();
    if (!visible.length) return;
    let nextIndex = 0;
    if (visible.length > 1) {
      do {
        nextIndex = Math.floor(Math.random() * visible.length);
      } while (nextIndex === state.lastIndex);
    }
    state.lastIndex = nextIndex;
    updateStage(visible[nextIndex]);
  }

  function updateStage(item) {
    const stage = document.getElementById("quoteCurrent");
    if (!stage) return;
    stage.classList.remove("fade-in");
    stage.classList.add("fade-out");
    window.setTimeout(() => {
      stage.innerHTML = `
        <div>
          <span class="section-index">${escapeHtml(item.categoryLabel)}</span>
          <blockquote>“${escapeHtml(item.quote)}”</blockquote>
          <p>${escapeHtml(item.description)}</p>
        </div>
      `;
      stage.classList.remove("fade-out");
      stage.classList.add("fade-in");
    }, 180);
  }

  function bindControls() {
    document.querySelectorAll(".filter-button").forEach((button) => {
      button.addEventListener("click", () => {
        document.querySelectorAll(".filter-button").forEach((item) => item.classList.remove("active"));
        button.classList.add("active");
        state.category = button.dataset.category;
        state.lastIndex = -1;
        renderGrid();
        revealRandom();
        window.App && window.App.observeReveals();
      });
    });
    document.getElementById("revealQuote")?.addEventListener("click", revealRandom);
  }

  return { init };
})();
