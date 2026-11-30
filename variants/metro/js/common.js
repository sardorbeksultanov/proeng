// Общие функции: обложка (шапка), подвал, переводы, markdown, загрузка данных
(function () {
  const C = window.PROENG, t = window.t, L = window.L;

  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Рисованные значки: одна толщина линии
  const svg = (d, cls) => `<svg class="ico ${cls || ""}" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ICON = {
    arrow: svg('<path d="M4 12h15M13 6l6 6-6 6"/>', "ico-arrow"),
    back: svg('<path d="M20 12H5M11 6l-6 6 6 6"/>'),
    tick: svg('<path d="M4 13l5 5L20 6"/>'),
    cross: svg('<path d="M6 6l12 12M18 6L6 18"/>'),
    play: svg('<path d="M7 5l12 7-12 7z"/>'),
    stop: svg('<rect x="6" y="6" width="12" height="12"/>')
  };

  // --- Мини-рендерер Markdown (заголовки, списки, цитаты, таблицы, **жирный**, *курсив*, `код`) ---
  function inline(s) {
    return esc(s)
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\*([^*]+)\*/g, "<em>$1</em>")
      .replace(/\[([^\]]+)\]\((https?:[^)\s]+|[\w./#?=&-]+)\)/g, '<a href="$2">$1</a>');
  }
  function md(src) {
    const lines = String(src || "").replace(/\r/g, "").split("\n");
    let out = "", i = 0;
    const isBlockStart = (l) => /^(#{1,4} |> |[-*] |\d+\. |\|)/.test(l);
    while (i < lines.length) {
      const l = lines[i];
      if (!l.trim()) { i++; continue; }
      let m;
      if ((m = l.match(/^(#{1,4}) (.*)/))) { const h = m[1].length + 1; out += `<h${h}>${inline(m[2])}</h${h}>`; i++; }
      else if (/^> /.test(l)) {
        const b = []; while (i < lines.length && /^> ?/.test(lines[i]) && lines[i].trim()) b.push(lines[i++].replace(/^> ?/, ""));
        out += `<blockquote>${inline(b.join(" "))}</blockquote>`;
      } else if (/^[-*] /.test(l)) {
        out += "<ul>"; while (i < lines.length && /^[-*] /.test(lines[i])) out += `<li>${inline(lines[i++].slice(2))}</li>`; out += "</ul>";
      } else if (/^\d+\. /.test(l)) {
        out += "<ol>"; while (i < lines.length && /^\d+\. /.test(lines[i])) out += `<li>${inline(lines[i++].replace(/^\d+\. /, ""))}</li>`; out += "</ol>";
      } else if (/^\|/.test(l)) {
        const rows = []; while (i < lines.length && /^\|/.test(lines[i])) rows.push(lines[i++]);
        const cells = (r) => r.replace(/^\||\|\s*$/g, "").split("|").map((c) => c.trim());
        const body = rows.filter((r) => !/^\|[\s:|-]+\|?\s*$/.test(r));
        out += '<div class="table-wrap"><table><thead><tr>' + cells(body[0]).map((c) => `<th>${inline(c)}</th>`).join("") + "</tr></thead><tbody>" +
          body.slice(1).map((r) => "<tr>" + cells(r).map((c) => `<td>${inline(c)}</td>`).join("") + "</tr>").join("") + "</tbody></table></div>";
      } else {
        const p = []; while (i < lines.length && lines[i].trim() && !isBlockStart(lines[i])) p.push(lines[i++]);
        out += `<p>${inline(p.join(" "))}</p>`;
      }
    }
    return out;
  }

  const getJSON = (url) => fetch(url, { cache: "no-cache" }).then((r) => { if (!r.ok) throw new Error(url); return r.json(); });
  const getText = (url) => fetch(url, { cache: "no-cache" }).then((r) => { if (!r.ok) throw new Error(url); return r.text(); });

  // Дата как её пишут на полях тетради: 17.11.26
  const fmtDate = (d) => { const [y, m, day] = d.split("-"); return `${day}.${m}.${y.slice(2)}`; };
  const contactUrl = () => (C.telegram ? `https://t.me/${C.telegram}` : "index.html#contact");
  const attempts = () => { try { return JSON.parse(localStorage.getItem("proeng_attempts") || "{}"); } catch (e) { return {}; } };

  // Запись в ленте: дата на полях, заголовок, конспект
  function entry(a) {
    return `<a class="entry" href="article.html#${encodeURIComponent(a.id)}">
      <span class="marg date">${fmtDate(a.date)}</span>
      <h3>${esc(L(a.title))}</h3>
      <p>${esc(L(a.excerpt))}</p>
      <span class="entry-meta"><span class="tag tag-${esc(a.category.toLowerCase())}">${esc(a.category)}</span><span>${t("min_read", { n: a.readTime })}</span>${ICON.arrow}</span>
    </a>`;
  }

  // Таблица пробных экзаменов с результатом красной ручкой
  function testsTable(list) {
    const done = attempts(), kind = { reading: "Reading", listening: "Listening", writing: "Writing" };
    return `<table class="tt"><thead><tr><th>${t("th_test")}</th><th>${t("th_time")}</th><th>${t("th_q")}</th><th>${t("th_result")}</th></tr></thead><tbody>` +
      list.map((x) => {
        const r = done[x.id];
        const res = r ? `<span class="grade-s">${r.total ? (r.band ? Number(r.band).toFixed(1) : `${r.score}/${r.total}`) : t("done")}</span>` : `<span class="btn-line">${t("start")} ${ICON.arrow}</span>`;
        return `<tr><td><a class="tt-link" href="test.html#${encodeURIComponent(x.id)}"><span class="tag tag-${esc(x.type)}">${kind[x.type] || esc(x.type)}</span>
          <strong>${esc(x.title)}</strong><span class="tt-desc">${esc(L(x.description))}</span></a></td>
          <td data-th="${t("th_time")}">${x.duration} ${t("min")}</td>
          <td data-th="${t("th_q")}">${x.questions ? x.questions : `2 ${t("tasks")}`}</td>
          <td data-th="${t("th_result")}"><a href="test.html#${encodeURIComponent(x.id)}" tabindex="-1">${res}</a></td></tr>`;
      }).join("") + "</tbody></table>";
  }

  function applyI18n(root) {
    (root || document).querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
    (root || document).querySelectorAll("[data-i18n-ph]").forEach((el) => { el.placeholder = t(el.dataset.i18nPh); el.setAttribute("aria-label", t(el.dataset.i18nPh)); });
  }

  function chrome() {
    document.documentElement.lang = window.LANG;
    applyI18n();
    const page = document.body.dataset.page || "";
    const link = (href, key, id) => `<a href="${href}"${page === id ? ' aria-current="page"' : ""}>${t(key)}</a>`;
    const h = document.getElementById("site-header");
    if (h) {
      h.className = "cover";
      h.innerHTML = `<div class="cover-in">
        <a class="plate" href="index.html" aria-label="ProENG">Pro<b>ENG</b></a>
        <nav class="cover-nav" aria-label="ProENG">
          ${link("blog.html", "nav_articles", "blog")}${link("tests.html", "nav_tests", "tests")}${link("index.html#about", "nav_about", "about")}
        </nav>
        <div class="langs" role="group" aria-label="Language">${window.LANGS.map((l) => `<button type="button" data-lang="${l}" aria-pressed="${l === window.LANG}">${l.toUpperCase()}</button>`).join("")}</div>
        <a class="btn btn-small" href="${contactUrl()}">${t("nav_cta")}</a>
      </div>`;
    }
    document.querySelectorAll("[data-lang]").forEach((b) => (b.onclick = () => {
      try { localStorage.setItem("proeng_lang", b.dataset.lang); } catch (e) {}
      location.reload();
    }));
    const f = document.getElementById("site-footer");
    if (f) {
      f.className = "foot";
      f.innerHTML = `<div class="foot-in">
        <a class="plate" href="index.html" aria-label="ProENG">Pro<b>ENG</b></a>
        <nav aria-label="ProENG">${link("blog.html", "nav_articles")}${link("tests.html", "nav_tests")}${link("index.html#about", "nav_about")}</nav>
        <p>© ${new Date().getFullYear()} ${esc(C.brand)}. ${t("footer_note")}</p>
      </div>`;
    }
  }

  window.PE = { esc, md, getJSON, getText, fmtDate, contactUrl, entry, testsTable, attempts, applyI18n, ICON };
  document.addEventListener("DOMContentLoaded", chrome);
})();
