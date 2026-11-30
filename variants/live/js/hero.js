// Вариант «Живая проверка»: правки преподавателя, которые посетитель принимает или отклоняет
document.addEventListener("DOMContentLoaded", () => {
  fillLanding();
  const e = PE.esc, $ = (id) => document.getElementById(id);
  // Абзац: обычные куски текста и правки (old → new)
  const PARTS = [
    "The pie charts ", { n: 1, old: "shows", neu: "show" }, " ",
    { n: 2, old: "the proportion of energy used by households", neu: "how households consumed energy" },
    " in 2000 and 2020. Heating was the ", { n: 3, old: "most biggest", neu: "largest" }, " part in both years. ",
    { n: 4, old: "I think people use more devices now, so electronic", neu: "Electronic" }, " devices ",
    { n: 5, old: "increased a lot", neu: "rose from 8% to 30%" }, "."
  ];
  const SUGS = PARTS.filter((p) => typeof p === "object");
  let state = {};            // n -> "ok" | "no"
  const text = $("doc-text"), list = $("sugs"), done = $("done");

  function drawText() {
    text.innerHTML = PARTS.map((p) => {
      if (typeof p === "string") return e(p);
      if (state[p.n] === "ok") return `<span class="sg ok">${e(p.neu)}</span>`;
      if (state[p.n] === "no") return e(p.old);
      return `<span class="sg pending" data-n="${p.n}"><del>${e(p.old)}</del><ins>${e(p.neu)}</ins></span>`;
    }).join("");
  }
  function drawCount() {
    const n = SUGS.filter((s) => !state[s.n]).length;
    $("left").textContent = t("l_left", { n });
    $("accept-all").hidden = n === 0;
    done.hidden = n !== 0;
  }
  function drawList() {
    list.innerHTML = SUGS.map((s) => `<li class="sug" data-n="${s.n}"><div><div class="sug-in">
      <p class="sug-diff"><del>${e(s.old)}</del> → <ins>${e(s.neu)}</ins></p>
      <p class="sug-note">${e(t("demo_n" + s.n))}</p>
      <div class="sug-act"><button type="button" class="yes" data-do="ok">${e(t("l_accept"))}</button><button type="button" data-do="no">${e(t("l_reject"))}</button></div>
    </div></div></li>`).join("");
  }
  function resolve(n, how) {
    state[n] = how;
    const card = list.querySelector(`.sug[data-n="${n}"]`);
    if (card) card.classList.add("gone");
    drawText(); drawCount();
  }
  list.addEventListener("click", (ev) => {
    const b = ev.target.closest("[data-do]"); if (!b) return;
    resolve(+b.closest(".sug").dataset.n, b.dataset.do);
  });
  $("accept-all").onclick = () => SUGS.forEach((s) => { if (!state[s.n]) resolve(s.n, "ok"); });
  $("reset").onclick = () => { state = {}; drawList(); drawText(); drawCount(); };

  // Подсветка пары «правка в тексте — карточка»
  const pair = (n, on) => document.querySelectorAll(`#editor [data-n="${n}"]`).forEach((el) => el.classList.toggle("on", on));
  ["mouseover", "focusin"].forEach((ev) => $("editor").addEventListener(ev, (x) => { const el = x.target.closest("[data-n]"); if (el) pair(el.dataset.n, true); }));
  ["mouseout", "focusout"].forEach((ev) => $("editor").addEventListener(ev, (x) => { const el = x.target.closest("[data-n]"); if (el) pair(el.dataset.n, false); }));

  drawList(); drawText(); drawCount();
});
