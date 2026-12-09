// ===== Custom cursor =====
(function () {
  if (window.matchMedia("(pointer: coarse)").matches) return;

  const ring = document.createElement("div");
  ring.className = "cursor";
  const dot = document.createElement("div");
  dot.className = "cursor-dot";
  document.body.append(ring, dot);

  let rx = window.innerWidth / 2, ry = window.innerHeight / 2;
  let tx = rx, ty = ry;

  window.addEventListener("mousemove", (e) => {
    tx = e.clientX; ty = e.clientY;
    dot.style.transform = `translate(${tx}px, ${ty}px) translate(-50%, -50%)`;
  });

  function loop() {
    rx += (tx - rx) * 0.18;
    ry += (ty - ry) * 0.18;
    ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
    requestAnimationFrame(loop);
  }
  loop();

  const hoverables = "a, button, .proj, .cert, .now-card, .art-card, .write-row, .btn, .nav a";
  document.querySelectorAll(hoverables).forEach((el) => {
    el.addEventListener("mouseenter", () => ring.classList.add("hover"));
    el.addEventListener("mouseleave", () => ring.classList.remove("hover"));
  });

  document.addEventListener("mouseleave", () => {
    ring.style.opacity = 0;
    dot.style.opacity = 0;
  });
  document.addEventListener("mouseenter", () => {
    ring.style.opacity = 1;
    dot.style.opacity = 1;
  });
})();

// ===== Scroll reveal =====
(function () {
  const els = document.querySelectorAll(".reveal");
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      }
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  els.forEach((el) => io.observe(el));
})();

// ===== Local clock =====
(function () {
  const el = document.querySelector("[data-clock]");
  if (!el) return;
  const fmt = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    timeZone: "Europe/Istanbul",
    hour12: false,
  });
  function tick() {
    el.textContent = fmt.format(new Date()) + " IST";
  }
  tick();
  setInterval(tick, 1000);
})();

// ===== Hero letter wobble on hover =====
(function () {
  const h = document.querySelector(".hero h1");
  if (!h) return;
  h.querySelectorAll(".wob").forEach((node) => {
    const text = node.textContent;
    node.textContent = "";
    [...text].forEach((c, i) => {
      const span = document.createElement("span");
      span.textContent = c === " " ? "\u00a0" : c;
      span.style.display = "inline-block";
      span.style.transition = "transform .35s cubic-bezier(.4,1.6,.4,1), color .25s ease";
      span.addEventListener("mouseenter", () => {
        const dir = Math.random() > .5 ? 1 : -1;
        span.style.transform = `translateY(${-6 - Math.random()*8}px) rotate(${dir * (4 + Math.random()*6)}deg)`;
      });
      span.addEventListener("mouseleave", () => {
        span.style.transform = "";
      });
      node.appendChild(span);
    });
  });
})();

// ===== Collapsible certificates =====
(function () {
  const grid = document.querySelector(".cert-grid[data-collapsible]");
  const btn = document.querySelector(".cert-more");
  if (!grid || !btn) return;
  const total = grid.querySelectorAll(".cert").length;
  if (total <= 8) return;
  grid.classList.add("collapsed");
  btn.hidden = false;
  btn.textContent = `Show all ${total} certificates`;
  btn.addEventListener("click", () => {
    const open = grid.classList.toggle("collapsed") === false;
    btn.setAttribute("aria-expanded", String(open));
    btn.textContent = open ? "Show fewer" : `Show all ${total} certificates`;
    if (!open) grid.scrollIntoView({ block: "start" });
  });
})();
