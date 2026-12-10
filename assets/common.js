(function () {
  const PAGES = [
    { key: "home", href: "index.html", label: "Overview" },
    { key: "inventory", href: "2-inventory-dashboard.html", label: "Inventory" },
    { key: "scenario", href: "1-scenario-explorer.html", label: "Scenario Explorer" },
    { key: "engage", href: "4-engagement.html", label: "Have Your Say" },
    { key: "actiondb", href: "3-action-database.html", label: "Action Database" },
    { key: "roadmap", href: "5-implementation-roadmap.html", label: "Implementation" },
  ];

  function buildHeader() {
    const host = document.getElementById("site-header");
    if (!host) return;
    const current = host.dataset.page || "";
    const nav = PAGES.map(
      (p) => `<a href="${p.href}" class="${p.key === current ? "active" : ""}">${p.label}</a>`
    ).join("");
    host.outerHTML = `
      <div class="concept-banner">
        <strong>CONCEPT MOCK-UP</strong> prepared in support of a proposal for RFP AB-2026-07559, 2027 Town of Banff Climate Action Plan.
        Not an official Town of Banff product. Figures marked <em>illustrative</em> are placeholders.
      </div>
      <header class="site-header">
        <div class="inner">
          <a class="brand" href="index.html">
            <span id="logo-slot"><span class="logo-placeholder">Town<br>logo</span></span>
            <span class="brand-text">
              <span class="town">Town of Banff</span>
              <span class="sub">2027 Climate Action Plan</span>
            </span>
          </a>
          <nav class="site-nav">${nav}</nav>
        </div>
      </header>`;

    // Uses assets/logo.png automatically once it is added to the folder.
    const img = new Image();
    img.onload = function () {
      const slot = document.getElementById("logo-slot");
      if (slot) slot.innerHTML = `<img src="assets/logo.png" alt="Town of Banff">`;
    };
    img.src = "assets/logo.png";
  }

  function buildFooter() {
    const host = document.getElementById("site-footer");
    if (!host) return;
    host.outerHTML = `
      <footer class="site-footer">
        <div class="inner">
          <div>Concept mock-up for proposal evaluation only. Baseline data: Town of Banff Renewable Energy
          Transition Roadmap (December 2019). All 2026+ values are illustrative.</div>
          <div><a href="index.html">Back to overview</a></div>
        </div>
      </footer>`;
  }

  window.toast = function (msg) {
    let t = document.getElementById("toast");
    if (!t) {
      t = document.createElement("div");
      t.id = "toast";
      t.className = "toast";
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => t.classList.remove("show"), 3200);
  };

  if (window.Chart) {
    Chart.defaults.font.family = '"Lato", "Segoe UI", Arial, sans-serif';
    Chart.defaults.color = "#443f3b";
    Chart.defaults.plugins.legend.labels.boxWidth = 12;
  }

  buildHeader();
  buildFooter();
})();
