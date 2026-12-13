(() => {
  // 窓口: どれか 1 つでも 1 行に入らなければ、その欄の全部を「名前の下にメール」にする (2026-12-13 代表)
  const fit = () => {
    new Set([...document.querySelectorAll(".ct")].map((c) => c.parentElement)).forEach((p) => {
      p.classList.remove("ct-stack");
      p.classList.add("ct-measure");
      const over = [...p.children].some((c) => c.classList.contains("ct") && c.scrollWidth > c.clientWidth + 1);
      p.classList.remove("ct-measure");
      p.classList.toggle("ct-stack", over);
    });
  };
  fit();
  addEventListener("resize", fit);
  if (document.fonts) document.fonts.ready.then(fit);
})();
(() => {
  const b = document.querySelector(".to-top");
  if (!b) return;
  const f = () => b.classList.toggle("show", scrollY > 600);
  addEventListener("scroll", f, { passive: true });
  f();
  b.addEventListener("click", (ev) => {
    ev.preventDefault();
    scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  });
})();
