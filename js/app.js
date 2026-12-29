(function () {
  const rootPrefix = document.body.dataset.root || "";
  const themeToggle = document.getElementById("theme-toggle");
  const menuToggle = document.getElementById("menu-toggle");
  const sidebar = document.getElementById("sidebar");
  const scrollTopBtn = document.getElementById("scroll-top");
  const searchInput = document.getElementById("global-search");
  const searchResults = document.getElementById("search-results");

  // 1. Theme (light/dark, respects saved preference or OS setting)
  function applyTheme(theme) {
    const isDark = theme === "dark";
    document.documentElement.classList.toggle("dark", isDark);
    document.documentElement.setAttribute("data-theme", theme);
    if (themeToggle) {
      themeToggle.textContent = isDark ? "☀️" : "🌙";
      themeToggle.setAttribute("aria-label", isDark ? "라이트 모드로 전환" : "다크 모드로 전환");
    }
  }

  const savedTheme =
    localStorage.getItem("stguide:theme") ||
    (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  applyTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = document.documentElement.classList.contains("dark") ? "light" : "dark";
      localStorage.setItem("stguide:theme", next);
      applyTheme(next);
    });
  }

  // 2. Mobile Sidebar Drawer
  if (menuToggle && sidebar) {
    menuToggle.addEventListener("click", () => {
      sidebar.classList.toggle("open");
    });
    document.addEventListener("click", (e) => {
      if (
        sidebar.classList.contains("open") &&
        !sidebar.contains(e.target) &&
        !menuToggle.contains(e.target)
      ) {
        sidebar.classList.remove("open");
      }
    });
  }

  // 3. Global Instant Search (powered by js/search-data.js)
  if (searchInput && searchResults && Array.isArray(window.GUIDEBOOK_SEARCH)) {
    const items = window.GUIDEBOOK_SEARCH;

    function renderResults(query) {
      const q = query.trim().toLowerCase();
      if (!q) {
        searchResults.classList.add("hidden");
        searchResults.innerHTML = "";
        return;
      }
      const matched = items
        .filter((it) =>
          (it.title + " " + it.category + " " + (it.excerpt || "")).toLowerCase().includes(q)
        )
        .slice(0, 12);

      if (matched.length === 0) {
        searchResults.innerHTML = '<div class="search-empty">검색 결과가 없습니다.</div>';
      } else {
        searchResults.innerHTML = matched
          .map(
            (it) =>
              `<a class="search-item" href="${rootPrefix}${it.url}">` +
              `<span class="search-item-cat">${it.category}</span>` +
              `<span class="search-item-title">${it.title}</span>` +
              (it.excerpt ? `<span class="search-item-excerpt">${it.excerpt}</span>` : "") +
              `</a>`
          )
          .join("");
      }
      searchResults.classList.remove("hidden");
    }

    searchInput.addEventListener("input", (e) => renderResults(e.target.value));
    searchInput.addEventListener("focus", (e) => {
      if (e.target.value.trim()) renderResults(e.target.value);
    });
    document.addEventListener("click", (e) => {
      if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
        searchResults.classList.add("hidden");
      }
    });
  }

  // 4. Esc closes open drawer/search
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (sidebar) sidebar.classList.remove("open");
      if (searchResults) searchResults.classList.add("hidden");
    }
  });

  // 5. Scroll-to-Top FAB
  if (scrollTopBtn) {
    window.addEventListener(
      "scroll",
      () => {
        scrollTopBtn.classList.toggle("show", window.scrollY > 360);
      },
      { passive: true }
    );
    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();
