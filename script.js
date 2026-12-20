(() => {
  const pages = [...document.querySelectorAll(".page")];
  const previous = document.querySelector(".previous");
  const next = document.querySelector(".next");
  const counter = document.querySelector(".page-count");
  let current = 0;
  let touchStartX = 0;

  function showPage(index) {
    current = Math.max(0, Math.min(pages.length - 1, index));
    pages.forEach((page, i) => {
      const active = i === current;
      page.classList.toggle("active", active);
      page.setAttribute("aria-hidden", String(!active));
    });
    previous.disabled = current === 0;
    next.disabled = current === pages.length - 1;
    counter.textContent = (current + 1) + " / " + pages.length;
  }

  previous.addEventListener("click", () => showPage(current - 1));
  next.addEventListener("click", () => showPage(current + 1));
  document.addEventListener("keydown", event => {
    if (event.key === "ArrowRight" || event.key === "PageDown") showPage(current + 1);
    if (event.key === "ArrowLeft" || event.key === "PageUp") showPage(current - 1);
  });

  document.addEventListener("touchstart", event => {
    touchStartX = event.changedTouches[0].clientX;
  }, { passive: true });
  document.addEventListener("touchend", event => {
    const delta = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(delta) > 55) showPage(current + (delta < 0 ? 1 : -1));
  }, { passive: true });

  showPage(0);
})();