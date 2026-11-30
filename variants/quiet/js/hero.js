// Вариант «Тихий премиум»: один вопрос True / False / Not Given на главной
document.addEventListener("DOMContentLoaded", () => {
  fillLanding();
  const box = document.getElementById("try"), res = document.getElementById("try-res");
  document.getElementById("try-more").innerHTML = `${PE.esc(t("q_more"))} ${PE.ICON.arrow}`;
  box.querySelectorAll(".try-opts button").forEach((b) => (b.onclick = () => {
    const ok = b.dataset.a === "NOT GIVEN";
    box.querySelectorAll(".try-opts button").forEach((x) => {
      x.disabled = true;
      if (x.dataset.a === "NOT GIVEN") x.classList.add("right");
      else if (x === b) x.classList.add("wrong");
    });
    document.getElementById("try-verdict").textContent = t(ok ? "q_right" : "q_wrong");
    res.hidden = false;
  }));
});
