// Движок mock-экзамена: Reading / Listening (автопроверка) и Writing (таймер + счётчик слов)
window.addEventListener("hashchange", () => location.reload());
document.addEventListener("DOMContentLoaded", async function () {
  const { esc, md, getJSON, ICON } = window.PE;
  const C = window.PROENG, t = window.t, L = window.L;
  const root = document.getElementById("exam");
  const id = new URLSearchParams(location.search).get("id") || decodeURIComponent(location.hash.slice(1));

  let test;
  try { test = await getJSON(`content/tests/${id}.json`); }
  catch (e) { root.innerHTML = `<div class="exam-center"><div class="exam-card"><h1>${esc(t("test_missing"))}</h1><div class="actions"><a class="btn" href="tests.html">${esc(t("to_list"))}</a></div></div></div>`; return; }

  document.title = test.title + " — ProENG";
  const isWriting = test.type === "writing";
  const questions = test.parts.flatMap((p) => (p.groups || []).flatMap((g) => g.questions.map((q) => ({ ...q, type: g.type }))));
  const answers = {};          // номер вопроса -> ответ
  const essays = {};           // индекс части -> текст
  let left = test.duration * 60, tick = null;

  const PALETTE = ["#2733b5", "#d81f2d", "#39b377", "#14161d", "#b7c1e8", "#8a5bd1", "#f0a202"];
  const words = (s) => (String(s || "").trim().match(/\S+/g) || []).length;
  const norm = (s) => String(s ?? "").trim().toLowerCase().replace(/\s+/g, " ").replace(/[.,;:!?]+$/, "");
  const isCorrect = (q) => [].concat(q.answer).map(norm).includes(norm(answers[q.n]));

  // Примерный band по числу верных ответов из 40 (Academic Reading / Listening)
  const BANDS = {
    reading: [[39, 9], [37, 8.5], [35, 8], [33, 7.5], [30, 7], [27, 6.5], [23, 6], [19, 5.5], [15, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5]],
    listening: [[39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5], [23, 6], [18, 5.5], [16, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5]]
  };
  function band(score, total) {
    const raw = Math.round((score / total) * 40);
    const row = (BANDS[test.type] || BANDS.reading).find(([min]) => raw >= min);
    return row ? row[1] : 2;
  }

  // ---------- Диаграммы (pie) ----------
  function pie(p) {
    const sum = p.slices.reduce((s, x) => s + x.value, 0);
    let a = -Math.PI / 2, paths = "";
    p.slices.forEach((s, i) => {
      const b = a + (s.value / sum) * Math.PI * 2;
      const pt = (ang) => `${(100 + 95 * Math.cos(ang)).toFixed(2)} ${(100 + 95 * Math.sin(ang)).toFixed(2)}`;
      paths += `<path d="M100 100 L${pt(a)} A95 95 0 ${b - a > Math.PI ? 1 : 0} 1 ${pt(b)} Z" fill="${PALETTE[i % PALETTE.length]}" stroke="#fff" stroke-width="2"/>`;
      a = b;
    });
    return `<figure><figcaption>${esc(p.title)}</figcaption><svg viewBox="0 0 200 200" width="210" role="img" aria-label="${esc(p.title)}">${paths}</svg>
      <ul class="legend">${p.slices.map((s, i) => `<li><i style="background:${PALETTE[i % PALETTE.length]}"></i>${esc(s.label)} — ${s.value}${esc(p.unit ?? "%")}</li>`).join("")}</ul></figure>`;
  }
  const chart = (p) => (p.pies ? `<div class="chart">${p.pies.map(pie).join("")}</div>` : "") + (p.image ? `<img src="${esc(p.image)}" alt="">` : "");

  // ---------- Вопросы ----------
  function qHTML(q, g) {
    let body;
    if (g.type === "mcq") {
      body = `<div>${esc(q.text)}</div>` + q.options.map((o) => `<label><input type="radio" name="q${q.n}" value="${esc(o[0])}">${esc(o)}</label>`).join("");
    } else if (g.type === "gap") {
      const inp = `<input type="text" id="in${q.n}" name="q${q.n}" autocomplete="off" spellcheck="false" aria-label="${q.n}">`;
      const tx = esc(q.text);
      body = tx.includes("____") ? tx.replace(/_{3,}/, inp) : `${tx} ${inp}`;
    } else {
      const opts = g.type === "tfng" ? ["TRUE", "FALSE", "NOT GIVEN"] : g.type === "ynng" ? ["YES", "NO", "NOT GIVEN"] : g.options;
      body = `<div>${esc(q.text)}</div><select id="in${q.n}" name="q${q.n}" aria-label="${q.n}"><option value="">— ${esc(t("choose"))} —</option>${opts.map((o) => `<option>${esc(o)}</option>`).join("")}</select>`;
    }
    return `<div class="q" id="q${q.n}"><div class="q-n">${q.n}</div><div class="q-body">${body}</div></div>`;
  }

  function partHTML(p, i) {
    let leftPane = "";
    if (p.audio) leftPane += `<div class="audio-box"><p>${esc(t("audio_real"))}</p><audio controls preload="metadata" src="${esc(p.audio)}"></audio></div>`;
    else if (p.transcript) leftPane += `<div class="audio-box"><p>${esc(t("audio_tts"))}</p><button type="button" class="btn btn-ink" data-tts="${i}">${ICON.play} ${esc(t("play"))}</button></div>`;
    if (p.heading) leftPane += `<h2>${esc(p.heading)}</h2>`;
    leftPane += md(p.passage || p.prompt || "") + chart(p);

    let right;
    if (isWriting) {
      right = `<h3 style="margin-top:0"><label for="essay${i}">${esc(t("your_answer"))}</label></h3><textarea class="essay" id="essay${i}" data-essay="${i}" placeholder="${esc(t("write_here"))}" spellcheck="false"></textarea>
        <div class="wc" data-wc="${i}">${esc(t("words", { n: 0, min: p.minWords }))}</div>`;
    } else {
      right = (p.groups || []).map((g) => `<div class="group"><div class="instr">${md(g.instruction)}</div>${g.questions.map((q) => qHTML(q, g)).join("")}</div>`).join("");
    }
    return `<div class="split" data-part="${i}"${i ? " hidden" : ""}><div class="pane pane-left">${leftPane}</div><div class="pane pane-right">${right}</div></div>`;
  }

  // ---------- Экраны ----------
  const KIND = { reading: "Reading", listening: "Listening", writing: "Writing" };
  function intro() {
    root.innerHTML = `<div class="exam-center"><div class="exam-card">
      <span class="tag tag-${esc(test.type)}">${KIND[test.type]}</span>
      <h1>${esc(test.title)}</h1>
      <div class="meta-row"><div><b>${test.duration} ${esc(t("min"))}</b>${esc(t("time"))}</div>
        <div><b>${isWriting ? test.parts.length : questions.length}</b>${esc(isWriting ? t("tasks") : t("questions"))}</div>
        ${isWriting ? "" : `<div><b>${test.parts.length}</b>${esc(t("parts"))}</div>`}</div>
      <div class="prose">${md(L(test.instructions) || "")}</div>
      <div class="actions"><button type="button" class="btn" id="start">${esc(t("start_test"))} ${ICON.arrow}</button><a class="btn-line" href="tests.html">${esc(t("back"))}</a></div>
    </div></div>`;
    document.getElementById("start").onclick = start;
  }

  function fmt(s) { return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`; }

  function start() {
    root.innerHTML = `<div class="exam-bar"><span class="title">${esc(test.title)}</span><span class="timer" id="timer" role="timer">${fmt(left)}</span>
        <button type="button" class="btn btn-small" id="finish">${esc(t("finish"))}</button></div>
      <div class="part-tabs">${test.parts.map((p, i) => `<button type="button" data-tab="${i}"${i ? "" : ' class="on"'}>${esc(p.title || "Part " + (i + 1))}</button>`).join("")}</div>
      ${test.parts.map(partHTML).join("")}
      <div class="q-nav">${questions.map((q) => `<button type="button" data-go="${q.n}">${q.n}</button>`).join("")}</div>`;

    const timerEl = document.getElementById("timer");
    tick = setInterval(() => {
      left--; timerEl.textContent = fmt(Math.max(left, 0));
      timerEl.classList.toggle("low", left <= 300);
      if (left <= 0) finish();
    }, 1000);

    const show = (i) => {
      root.querySelectorAll("[data-part]").forEach((el) => (el.hidden = +el.dataset.part !== i));
      root.querySelectorAll("[data-tab]").forEach((b) => b.classList.toggle("on", +b.dataset.tab === i));
    };
    root.querySelectorAll("[data-tab]").forEach((b) => (b.onclick = () => show(+b.dataset.tab)));

    root.addEventListener("input", (ev) => {
      const el = ev.target;
      if (el.dataset.essay !== undefined) {
        const i = +el.dataset.essay, n = words(el.value), min = test.parts[i].minWords;
        essays[i] = el.value;
        const wc = root.querySelector(`[data-wc="${i}"]`);
        wc.textContent = t("words", { n, min }); wc.classList.toggle("ok", n >= min);
      } else if (el.name && el.name[0] === "q") {
        const n = el.name.slice(1);
        answers[n] = el.value;
        root.querySelector(`[data-go="${n}"]`).classList.toggle("done", !!el.value.trim());
      }
    });

    root.querySelectorAll("[data-go]").forEach((b) => (b.onclick = () => {
      const el = document.getElementById("q" + b.dataset.go);
      show(+el.closest("[data-part]").dataset.part);
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      el.classList.add("flash"); setTimeout(() => el.classList.remove("flash"), 1200);
    }));

    root.querySelectorAll("[data-tts]").forEach((b) => (b.onclick = () => {
      const idle = `${ICON.play} ${esc(t("play"))}`;
      if (!("speechSynthesis" in window)) { b.textContent = t("tts_unsupported"); b.disabled = true; return; }
      if (speechSynthesis.speaking) { speechSynthesis.cancel(); b.innerHTML = idle; return; }
      const u = new SpeechSynthesisUtterance(test.parts[+b.dataset.tts].transcript);
      u.lang = "en-GB"; u.rate = 0.92;
      u.onend = () => (b.innerHTML = idle);
      speechSynthesis.speak(u); b.innerHTML = `${ICON.stop} ${esc(t("stop"))}`;
    }));

    // Подтверждение прямо на кнопке: первый клик спрашивает, второй завершает
    const fin = document.getElementById("finish"); let armed = null;
    fin.onclick = () => {
      if (armed) return finish();
      const blank = isWriting ? 0 : questions.filter((q) => !norm(answers[q.n])).length;
      fin.textContent = blank ? t("confirm_blank", { n: blank }) : t("confirm_finish");
      armed = setTimeout(() => { armed = null; fin.textContent = t("finish"); }, 5000);
    };
    window.onbeforeunload = () => "";
  }

  function save(result) {
    try {
      const all = JSON.parse(localStorage.getItem("proeng_attempts") || "{}");
      all[test.id] = { ...result, date: new Date().toISOString() };
      localStorage.setItem("proeng_attempts", JSON.stringify(all));
    } catch (e) {}
  }

  function finish() {
    clearInterval(tick); window.onbeforeunload = null;
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    window.scrollTo(0, 0);
    isWriting ? writingResult() : scoreResult();
  }

  function scoreResult() {
    const score = questions.filter(isCorrect).length, total = questions.length, b = band(score, total);
    save({ score, total, band: b });
    const rows = questions.map((q) => {
      const ok = isCorrect(q);
      return `<tr><td>${q.n}</td><td>${esc(answers[q.n] || "—")}</td><td>${esc([].concat(q.answer).join(" / "))}</td><td class="${ok ? "ok-cell" : "bad-cell"}">${ok ? ICON.tick : ICON.cross}</td></tr>`;
    }).join("");
    const scripts = test.parts.filter((p) => p.transcript).map((p) => `<h3 style="margin-top:28px">${esc(t("transcript"))} — ${esc(p.title || "")}</h3><div class="essay-out">${esc(p.transcript)}</div>`).join("");
    root.innerHTML = `<div class="exam-center"><div class="exam-card">
      <span class="tag tag-${esc(test.type)}">${esc(t("result"))}</span><h1>${esc(test.title)}</h1>
      <div class="score"><span class="grade">${b.toFixed(1)}</span><div><b>${score}/${total}</b>${esc(t("correct_answers"))}</div><div>${esc(t("approx_band"))}</div></div>
      ${total < 40 ? `<p class="small" style="margin-bottom:18px">${esc(t("band_scaled"))}</p>` : ""}
      <div class="table-wrap"><table><thead><tr><th>${esc(t("th_n"))}</th><th>${esc(t("th_your"))}</th><th>${esc(t("th_right"))}</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>
      ${scripts}
      <div class="actions"><a class="btn" href="${window.PE.contactUrl()}">${esc(t("review_with_teacher"))} ${ICON.arrow}</a>
        <button type="button" class="btn-line" onclick="location.reload()">${esc(t("again"))}</button><a class="btn-line" href="tests.html">${esc(t("all_tests"))}</a></div>
    </div></div>`;
  }

  function writingResult() {
    save({ score: 0, total: 0 });
    const text = test.parts.map((p, i) => `=== ${p.title} (${words(essays[i])} words) ===\n${(essays[i] || "").trim()}`).join("\n\n");
    root.innerHTML = `<div class="exam-center"><div class="exam-card">
      <span class="tag tag-writing">${esc(t("writing_done_h"))}</span><h1>${esc(test.title)}</h1>
      <p style="margin:18px 0 8px;max-width:60ch">${esc(t("writing_done_p"))}</p>
      ${test.parts.map((p, i) => `<h3 style="margin-top:22px">${esc(p.title)} — ${esc(t("words_n", { n: words(essays[i]) }))} ${words(essays[i]) >= p.minWords ? `<span class="ok-cell">${ICON.tick}</span>` : `<span class="bad-cell">(${esc(t("below_min", { min: p.minWords }))})</span>`}</h3>
        <div class="essay-out">${esc((essays[i] || "").trim() || "— " + t("no_answer") + " —")}</div>`).join("")}
      <div class="actions"><button type="button" class="btn" id="copy">${esc(t("copy"))}</button>
        ${C.telegram ? `<a class="btn btn-ink" target="_blank" rel="noopener" href="https://t.me/${esc(C.telegram)}">${esc(t("send_tg"))}</a>` : ""}
        <button type="button" class="btn-line" id="dl">${esc(t("download"))}</button><a class="btn-line" href="tests.html">${esc(t("all_tests"))}</a></div>
    </div></div>`;
    document.getElementById("copy").onclick = async (ev) => {
      try { await navigator.clipboard.writeText(text); ev.target.textContent = t("copied"); } catch (e) { ev.target.textContent = t("copy_fail"); }
    };
    document.getElementById("dl").onclick = () => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
      a.download = `${test.id}.txt`; a.click();
    };
  }

  intro();
});
