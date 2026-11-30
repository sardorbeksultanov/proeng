// Вариант «История в четыре экрана»: появление строк и точки прогресса
document.addEventListener("DOMContentLoaded", () => {
  const e = PE.esc, I = PE.ICON, $ = (id) => document.getElementById(id);
  const screens = [...document.querySelectorAll(".scr")];

  document.querySelectorAll(".langs [data-lang]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === LANG));
  document.querySelectorAll("[data-next]").forEach((a) => (a.innerHTML = `${e(t("s_next"))} ${I.arrow}`));
  $("go-tests").innerHTML = `${e(t("cta_test"))} ${I.arrow}`;
  $("go-articles").innerHTML = `${e(t("all_articles"))} ${I.arrow}`;
  $("go-about").innerHTML = `${e(t("nav_about"))} ${I.arrow}`;
  $("dots").innerHTML = screens.map((s, i) => `<a href="#${s.id}" aria-label="${i + 1} / ${screens.length}"></a>`).join("");
  const dots = [...document.querySelectorAll("#dots a")];

  // Экран «входит», когда занял больше половины окна; строки выходят по очереди один раз
  const io = new IntersectionObserver((items) => items.forEach((it) => {
    if (!it.isIntersecting) return;
    it.target.classList.add("in");
    dots.forEach((d, i) => screens[i] === it.target ? d.setAttribute("aria-current", "true") : d.removeAttribute("aria-current"));
  }), { threshold: 0.5 });
  screens.forEach((s) => io.observe(s));
  screens[0].classList.add("in");

  fillLanding().then(({ tests }) => {
    $("chips").innerHTML = tests.map((x) => `<li><a href="test.html#${encodeURIComponent(x.id)}">${e(x.title)}</a></li>`).join("");
  });
});
