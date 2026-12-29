(() => {
  const navToggle = document.querySelector("[data-nav-toggle]");
  const navLinks = document.querySelector("[data-nav-links]");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const filterButtons = [...document.querySelectorAll("[data-filter]")];
  const filterCards = [...document.querySelectorAll("[data-route-region]")];
  const filterCount = document.querySelector("[data-filter-count]");

  if (filterButtons.length && filterCards.length) {
    const applyFilter = (value) => {
      let visible = 0;
      filterCards.forEach((card) => {
        const match = value === "all" || card.dataset.routeRegion === value;
        card.classList.toggle("is-hidden", !match);
        if (match) visible += 1;
      });

      filterButtons.forEach((button) => {
        const active = button.dataset.filter === value;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
      });

      if (filterCount) {
        filterCount.textContent = `Showing ${visible} ${visible === 1 ? "route" : "routes"}`;
      }
    };

    filterButtons.forEach((button) => {
      button.addEventListener("click", () => applyFilter(button.dataset.filter));
    });
  }

  const tocLinks = [...document.querySelectorAll(".toc a[href^='#']")];
  const headings = tocLinks
    .map((link) => document.getElementById(link.getAttribute("href").slice(1)))
    .filter(Boolean);

  if (tocLinks.length && headings.length && "IntersectionObserver" in window) {
    const linkById = new Map(
      tocLinks.map((link) => [link.getAttribute("href").slice(1), link])
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];

        if (!visible) return;

        tocLinks.forEach((link) => link.classList.remove("is-active"));
        const active = linkById.get(visible.target.id);
        if (active) active.classList.add("is-active");
      },
      { rootMargin: "-18% 0px -68% 0px", threshold: 0 }
    );

    headings.forEach((heading) => observer.observe(heading));
  }
})();
