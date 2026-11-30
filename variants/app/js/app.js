// Вариант «Сайт как приложение»: вкладки, карточки и шторка со статьёй
document.addEventListener("DOMContentLoaded", () => {
  const e = PE.esc, I = PE.ICON, $ = (id) => document.getElementById(id);
  const ico = (d) => `<svg class="ico" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const TABS = [
    ["home", "a_home", '<path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1z"/>'],
    ["articles", "nav_articles", '<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7"/>'],
    ["tests", "a_tests", '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>'],
    ["teacher", "a_teacher", '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>']
  ];

  // --- Вкладки: переключаются мгновенно, без анимации (ими пользуются постоянно) ---
  $("dock").innerHTML = TABS.map(([id, key, d]) => `<a href="#${id}" data-tab="${id}">${ico(d)}<span>${e(t(key))}</span></a>`).join("");
  function route() {
    const id = TABS.some((x) => x[0] === location.hash.slice(1)) ? location.hash.slice(1) : "home";
    TABS.forEach(([v]) => ($("v-" + v).hidden = v !== id));
    document.querySelectorAll("#dock a").forEach((a) => a.dataset.tab === id ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route); route();
  document.querySelectorAll(".langs [data-lang]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === LANG));
  $("start").innerHTML = `${e(t("a_start"))} ${I.arrow}`;
  $("drawer-close").innerHTML = I.cross; $("drawer-close").setAttribute("aria-label", t("a_close"));

  // --- Данные ---
  const KIND = { reading: "Reading", listening: "Listening", writing: "Writing" };
  fillLanding().then(({ arts, tests }) => {
    const done = PE.attempts();
    $("rail").innerHTML = arts.map((a) => `<button type="button" class="card acard" data-open="${e(a.id)}">
      <span class="tag">${e(a.category)}</span><h3>${e(L(a.title))}</h3><p>${e(L(a.excerpt))}</p><small>${PE.fmtDate(a.date)} · ${e(t("min_read", { n: a.readTime }))}</small></button>`).join("");
    $("feed").innerHTML = arts.map((a) => `<button type="button" class="card rowlink" data-open="${e(a.id)}">
      <span class="tag">${e(a.category)}</span><strong>${e(L(a.title))}</strong><small>${PE.fmtDate(a.date)} · ${e(t("min_read", { n: a.readTime }))}</small><span class="end">${I.arrow}</span></button>`).join("");
    const rows = tests.map((x) => {
      const r = done[x.id];
      const end = r ? `<span class="grade-s">${r.total ? (r.band ? Number(r.band).toFixed(1) : `${r.score}/${r.total}`) : e(t("done"))}</span>` : I.arrow;
      return `<a class="card rowlink" href="test.html#${encodeURIComponent(x.id)}"><span class="tag">${KIND[x.type] || e(x.type)}</span><strong>${e(x.title)}</strong>
        <small>${x.duration} ${e(t("min"))} · ${x.questions ? `${x.questions} ${e(t("questions"))}` : `2 ${e(t("tasks"))}`}</small><span class="end">${end}</span></a>`;
    }).join("");
    $("home-tests").innerHTML = rows; $("all-tests").innerHTML = rows;
    document.addEventListener("click", (ev) => { const b = ev.target.closest("[data-open]"); if (b) openArticle(arts.find((a) => a.id === b.dataset.open), b); });
  });

  // --- Шторка ---
  const drawer = $("drawer"), scrim = $("scrim"), body = $("drawer-body");
  let opener = null;
  async function openArticle(a, from) {
    opener = from;
    body.innerHTML = `<span class="tag">${e(a.category)}</span><h2 id="drawer-title">${e(L(a.title))}</h2><div class="prose"><p>${e(t("loading"))}</p></div>`;
    drawer.hidden = scrim.hidden = false; document.documentElement.style.overflow = "hidden";
    requestAnimationFrame(() => requestAnimationFrame(() => { drawer.classList.add("open"); scrim.classList.add("open"); }));
    $("drawer-close").focus();
    const md = await PE.getText(`content/articles/${LANG}/${a.file}`).catch(() => PE.getText(`content/articles/ru/${a.file}`)).catch(() => t("load_fail"));
    body.querySelector(".prose").innerHTML = PE.md(md);
  }
  function close() {
    drawer.classList.remove("open", "dragging"); scrim.classList.remove("open"); drawer.style.transform = "";
    document.documentElement.style.overflow = "";
    setTimeout(() => { if (!drawer.classList.contains("open")) drawer.hidden = scrim.hidden = true; }, 520);
    if (opener) opener.focus();
  }
  $("drawer-close").onclick = close; scrim.onclick = close;
  document.addEventListener("keydown", (ev) => { if (ev.key === "Escape" && !drawer.hidden) close(); });
  body.addEventListener("click", (ev) => { if (ev.target.closest("a[href]")) close(); });

  // Свайп вниз за верхнюю часть шторки: тянется за пальцем, закрывается по расстоянию или скорости
  const top = $("drawer-top"); let y0 = 0, t0 = 0, dy = 0, drag = false;
  top.addEventListener("pointerdown", (ev) => {
    if (ev.target.closest("button")) return;
    drag = true; y0 = ev.clientY; t0 = performance.now(); dy = 0; top.setPointerCapture(ev.pointerId); drawer.classList.add("dragging");
  });
  top.addEventListener("pointermove", (ev) => {
    if (!drag) return;
    dy = Math.max(0, ev.clientY - y0);
    drawer.style.transform = `translate(-50%, ${dy}px)`;
  });
  const end = () => {
    if (!drag) return; drag = false;
    const v = dy / Math.max(1, performance.now() - t0);
    drawer.classList.remove("dragging"); drawer.style.transform = "";
    if (dy > 120 || v > 0.5) close();
  };
  top.addEventListener("pointerup", end); top.addEventListener("pointercancel", end);
});
