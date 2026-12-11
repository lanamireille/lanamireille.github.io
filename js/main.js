(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };

  /* ---------- Projects from data/projects.js ---------- */
  const numerals = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
  const list = document.getElementById("project-list");
  (window.PROJECTS || []).forEach((p, i) => {
    const li = el("li");
    const card = el("article", "row project");
    const badge = el("span", "row__badge", numerals[i] || String(i + 1));
    badge.setAttribute("aria-hidden", "true");
    const main = el("div", "row__main");

    const top = el("div", "project__top");
    top.append(el("h3", "project__title", p.title));
    if (p.tags && p.tags.length) top.append(el("span", "project__tags", p.tags.join(" / ")));
    main.append(top, el("p", "project__blurb", p.blurb));

    if (p.link) {
      const a = el("a", "project__link", "View project →");
      a.href = p.link; a.target = "_blank"; a.rel = "noopener";
      a.setAttribute("aria-label", `View ${p.title}`);
      main.append(a);
    }
    card.append(badge, main);
    li.append(card);
    list.append(li);
  });

  /* ---------- Keyboard menu (↑ ↓ to move, Enter to open) ---------- */
  const items = [...document.querySelectorAll(".menu__item")];
  let current = -1;
  const select = (i) => {
    current = (i + items.length) % items.length;
    items.forEach((x, n) => x.classList.toggle("is-active", n === current));
    items[current].focus({ preventScroll: true });
  };
  items.forEach((item, i) => {
    item.addEventListener("mouseenter", () => { current = i; items.forEach(x => x.classList.remove("is-active")); });
    item.addEventListener("focus", () => { current = i; });
    item.addEventListener("blur", () => item.classList.remove("is-active"));
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    const inMenu = document.activeElement && document.activeElement.closest(".menu");
    const atTop = window.scrollY < window.innerHeight / 2;
    if (!inMenu && !atTop) return;
    e.preventDefault();
    select(e.key === "ArrowDown" ? current + 1 : current - 1);
  });

  /* ---------- Soft reveal on scroll ---------- */
  const targets = document.querySelectorAll(".heading, .about__text, .facts li, .projects > li, .skills, .contact__intro, .contact");
  if (!reduceMotion && "IntersectionObserver" in window) {
    targets.forEach((t, i) => { t.classList.add("reveal"); t.style.transitionDelay = `${(i % 4) * 90}ms`; });
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { threshold: 0.15 });
    targets.forEach(t => io.observe(t));
  }

  document.getElementById("year").textContent = new Date().getFullYear();
})();
