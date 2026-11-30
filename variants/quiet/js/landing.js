// Общие блоки главной страницы для вариантов: статьи, тесты, «Обо мне», контакты, шкала.
// Заполняет только те элементы, которые есть на странице. Возвращает Promise с данными.
window.fillLanding = function () {
  const C = window.PROENG, T = C.teacher, e = PE.esc, I = PE.ICON;
  const set = (id, fn) => { const el = document.getElementById(id); if (el) fn(el); };

  set("hero-cta", (el) => { el.innerHTML = `${e(t("cta_write"))} ${I.arrow}`; el.href = PE.contactUrl(); });
  set("hero-test", (el) => (el.innerHTML = `${e(t("cta_test"))} ${I.arrow}`));
  set("all-articles", (el) => (el.innerHTML = `${e(t("all_articles"))} ${I.arrow}`));

  set("photo", (el) => (el.innerHTML = T.photo ? `<img src="${e(T.photo)}" alt="${e(L(T.name))}">` : `<div class="photo-empty">${e(t("photo_slot"))}</div>`));
  set("t-name", (el) => (el.textContent = L(T.name)));
  set("t-role", (el) => (el.textContent = L(T.role) + (T.ielts ? ` · IELTS ${T.ielts}` : "")));
  set("t-bio", (el) => (el.innerHTML = L(T.bio).map((p) => `<p>${e(p)}</p>`).join("")));
  set("t-facts", (el) => (el.innerHTML = L(T.facts).map((f) => `<li>${I.tick}<span>${e(f)}</span></li>`).join("")));

  set("incl", (el) => (el.innerHTML = [1, 2, 3].map((n) => `<li>${I.tick}<span>${e(t("incl_" + n))}</span></li>`).join("")));
  set("contacts", (el) => {
    const cs = [];
    if (C.telegram) cs.push(`<a class="btn" href="https://t.me/${e(C.telegram)}">Telegram: @${e(C.telegram)} ${I.arrow}</a>`);
    if (C.phone) cs.push(`<a class="btn btn-paper" href="tel:${e(C.phone.replace(/[^+\d]/g, ""))}">${e(C.phone)}</a>`);
    if (C.instagram) cs.push(`<a class="btn btn-paper" href="https://instagram.com/${e(C.instagram)}">Instagram</a>`);
    el.innerHTML = cs.join("") || `<p>${e(t("contacts_empty"))}</p>`;
  });
  set("bands", (el) => (el.innerHTML = [["39–40", "9.0"], ["37–38", "8.5"], ["35–36", "8.0"], ["33–34", "7.5"], ["30–32", "7.0"], ["27–29", "6.5"], ["23–26", "6.0"], ["19–22", "5.5"], ["15–18", "5.0"]]
    .map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join("")));

  return Promise.all([PE.getJSON("content/articles.json"), PE.getJSON("content/tests.json")]).then(([arts, tests]) => {
    arts.sort((a, b) => b.date.localeCompare(a.date));
    set("latest", (el) => (el.innerHTML = arts.slice(0, 3).map(PE.entry).join("")));
    set("tests", (el) => (el.innerHTML = PE.testsTable(tests)));
    return { arts, tests };
  }).catch(() => {
    set("latest", (el) => (el.innerHTML = `<p class="empty">${e(t("load_fail"))}</p>`));
    return { arts: [], tests: [] };
  });
};
