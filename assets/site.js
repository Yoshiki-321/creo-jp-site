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
