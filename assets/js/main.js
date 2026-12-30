// Altairu ポートフォリオ / プロジェクト一覧サイト スクリプト

(() => {
  // モバイルナビゲーション開閉
  const menuToggle = document.querySelector("[data-menu-toggle]");
  const mobileMenu = document.getElementById("mobile-menu");
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mobileMenu.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // プロジェクトのカテゴリフィルタ切替
  const filterButtons = Array.from(document.querySelectorAll("[data-filter-btn]"));
  const projectCards = Array.from(document.querySelectorAll("[data-project-card]"));
  const filterCount = document.querySelector("[data-filter-count]");

  if (filterButtons.length > 0 && projectCards.length > 0) {
    function applyFilter(category) {
      let visibleCount = 0;

      projectCards.forEach((card) => {
        const cardCategory = card.getAttribute("data-category");
        const matched = category === "all" || cardCategory === category;
        card.hidden = !matched;
        if (matched) visibleCount += 1;
      });

      filterButtons.forEach((btn) => {
        const selected = btn.getAttribute("data-filter-btn") === category;
        btn.setAttribute("aria-pressed", String(selected));
      });

      if (filterCount) {
        filterCount.textContent = `${visibleCount} 件表示中`;
      }
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const category = btn.getAttribute("data-filter-btn") || "all";
        applyFilter(category);
      });
    });

    // 初期件数の反映
    applyFilter("all");
  }
})();
