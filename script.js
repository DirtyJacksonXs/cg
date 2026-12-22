(() => {
  const pages = [...document.querySelectorAll(".page")];
  const previous = document.querySelector(".previous");
  const next = document.querySelector(".next");
  let current = 0;
  let busy = false;
  let touchStartX = 0;
  const duration = 860;

  function syncControls() {
    previous.disabled = current === 0 || busy;
    next.disabled = current === pages.length - 1 || busy;
  }

  function settle() {
    pages.forEach((page, i) => {
      page.classList.remove("active", "underlay", "turning", "backwards");
      page.setAttribute("aria-hidden", "true");
      page.style.zIndex = "";
    });
    pages[current].classList.add("active");
    pages[current].setAttribute("aria-hidden", "false");
    syncControls();
    busy = false;
  }

  function turn(direction) {
    if (busy) return;
    const target = current + direction;
    if (target < 0 || target >= pages.length) return;
    busy = true;
    const outgoing = pages[current];
    const incoming = pages[target];

    incoming.classList.add("underlay");
    incoming.setAttribute("aria-hidden", "false");
    outgoing.classList.add("turning");
    outgoing.classList.toggle("backwards", direction < 0);
    outgoing.style.zIndex = "3";
    incoming.style.zIndex = "2";
    syncControls();

    const finish = () => {
      outgoing.removeEventListener("animationend", finish);
      current = target;
      settle();
    };
    outgoing.addEventListener("animationend", finish, { once: true });
    window.setTimeout(() => {
      if (busy) finish();
    }, duration + 80);
  }

  previous.addEventListener("click", () => turn(-1));
  next.addEventListener("click", () => turn(1));
  document.addEventListener("keydown", event => {
    if (event.key === "ArrowRight" || event.key === "PageDown") turn(1);
    if (event.key === "ArrowLeft" || event.key === "PageUp") turn(-1);
  });

  document.addEventListener("touchstart", event => {
    touchStartX = event.changedTouches[0].clientX;
  }, { passive: true });
  document.addEventListener("touchend", event => {
    const delta = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(delta) > 55) turn(delta < 0 ? 1 : -1);
  }, { passive: true });

  pages.forEach((page, i) => {
    page.setAttribute("aria-hidden", String(i !== 0));
  });
  pages[0].classList.add("active");
  syncControls();
})();