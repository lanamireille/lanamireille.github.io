(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Projects from data/projects.js ---------- */
  const list = document.getElementById("project-list");
  const projects = window.PROJECTS || [];
  projects.forEach((p, i) => {
    const li = document.createElement("li");
    const card = document.createElement("article");
    card.className = "project";

    const num = document.createElement("span");
    num.className = "project__num";
    num.setAttribute("aria-hidden", "true");
    num.textContent = String(i + 1).padStart(2, "0");

    const h = document.createElement("h3");
    h.textContent = p.title;

    const blurb = document.createElement("p");
    blurb.textContent = p.blurb;

    const tags = document.createElement("ul");
    tags.className = "tags";
    tags.setAttribute("aria-label", "Tags");
    (p.tags || []).forEach(t => {
      const tag = document.createElement("li");
      tag.textContent = t;
      tags.appendChild(tag);
    });

    card.append(num, h, blurb, tags);
    if (p.link) {
      const a = document.createElement("a");
      a.className = "btn";
      a.href = p.link;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = "View →";
      a.setAttribute("aria-label", `View ${p.title}`);
      card.appendChild(a);
    }
    li.appendChild(card);
    list.appendChild(li);
  });

  /* ---------- Keyboard menu (↑ ↓ to move, Enter to go) ---------- */
  const items = [...document.querySelectorAll(".menu__item")];
  let current = -1;
  const select = (i) => {
    current = (i + items.length) % items.length;
    items.forEach((el, n) => el.classList.toggle("is-active", n === current));
    items[current].focus({ preventScroll: true });
  };
  items.forEach((el, i) => {
    el.addEventListener("mouseenter", () => { current = i; items.forEach(x => x.classList.remove("is-active")); });
    el.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") { e.preventDefault(); select(current + 1); }
      if (e.key === "ArrowUp")   { e.preventDefault(); select(current - 1); }
    });
    el.addEventListener("focus", () => { current = i; });
    el.addEventListener("blur", () => el.classList.remove("is-active"));
  });
  document.addEventListener("keydown", (e) => {
    const atTop = window.scrollY < window.innerHeight / 2;
    if (!atTop || document.activeElement && document.activeElement.closest(".menu")) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      select(e.key === "ArrowDown" ? current + 1 : current - 1);
    }
  });

  /* ---------- Theme switcher ---------- */
  const themes = ["blue", "red", "yellow"];
  const root = document.documentElement;
  const btn = document.querySelector(".theme-btn");
  const label = btn.querySelector("b");
  const apply = (t) => {
    root.dataset.theme = t;
    label.textContent = t[0].toUpperCase() + t.slice(1);
  };
  try { const saved = localStorage.getItem("theme"); if (themes.includes(saved)) apply(saved); } catch (_) {}
  btn.addEventListener("click", () => {
    const next = themes[(themes.indexOf(root.dataset.theme) + 1) % themes.length];
    if (!reduceMotion) {
      const f = document.createElement("div");
      f.className = "flash";
      document.body.appendChild(f);
      setTimeout(() => apply(next), 200);
      f.addEventListener("animationend", () => f.remove());
    } else {
      apply(next);
    }
    try { localStorage.setItem("theme", next); } catch (_) {}
  });

  /* ---------- Reveal on scroll ---------- */
  const targets = document.querySelectorAll(".panel > h2, .about__card, .stats, .projects > li, .skills, .contact, .contact__intro");
  if (!reduceMotion && "IntersectionObserver" in window) {
    targets.forEach(el => el.classList.add("reveal"));
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { threshold: 0.15 });
    targets.forEach(el => io.observe(el));
  }

  document.getElementById("year").textContent = new Date().getFullYear();
})();
