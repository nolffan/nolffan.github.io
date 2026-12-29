// The screenshots, bigger: a click on one opens it over the page. The arrow
// keys (or a swipe) move through that game's screenshots only, and stop at
// its first and last; Esc, the close button or a click beside the image
// closes it. Without this script each screenshot is a plain link to itself.
(() => {
  const galleries = document.querySelectorAll(".gallery");
  if (!galleries.length) return;

  const box = document.createElement("div");
  box.className = "lightbox";
  box.hidden = true;
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.setAttribute("aria-label", "Screenshot");
  box.innerHTML =
    '<button class="lb-close" type="button" aria-label="Close">×</button>' +
    '<button class="lb-prev" type="button" aria-label="Previous screenshot">‹</button>' +
    '<figure><img alt=""><figcaption><span class="lb-text"></span><span class="lb-count"></span></figcaption></figure>' +
    '<button class="lb-next" type="button" aria-label="Next screenshot">›</button>';
  document.body.append(box);

  const img = box.querySelector("img");
  const text = box.querySelector(".lb-text");
  const count = box.querySelector(".lb-count");
  const prev = box.querySelector(".lb-prev");
  const next = box.querySelector(".lb-next");
  const close = box.querySelector(".lb-close");
  let shots = [], at = 0, opener = null;

  function show(i) {
    if (i < 0 || i >= shots.length) return;      // no further than this game
    at = i;
    const a = shots[at];
    img.src = a.href;
    img.alt = a.querySelector("img").alt;
    text.textContent = img.alt;
    count.textContent = (at + 1) + " / " + shots.length;
    prev.disabled = at === 0;
    next.disabled = at === shots.length - 1;
  }

  function open(list, i, a) {
    shots = list;
    opener = a;
    box.hidden = false;
    document.documentElement.classList.add("lb-open");
    show(i);
    close.focus();
  }

  function shut() {
    box.hidden = true;
    img.removeAttribute("src");
    document.documentElement.classList.remove("lb-open");
    if (opener) opener.focus();
  }

  galleries.forEach(g => {
    const list = [...g.querySelectorAll("a.shot")];
    list.forEach((a, i) => a.addEventListener("click", e => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      open(list, i, a);
    }));
  });

  prev.addEventListener("click", () => show(at - 1));
  next.addEventListener("click", () => show(at + 1));
  close.addEventListener("click", shut);
  box.addEventListener("click", e => { if (e.target === box) shut(); });

  document.addEventListener("keydown", e => {
    if (box.hidden) return;
    if (e.key === "Escape") { e.preventDefault(); shut(); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); show(at - 1); }
    else if (e.key === "ArrowRight") { e.preventDefault(); show(at + 1); }
    else if (e.key === "Tab") {
      // keep the focus in the viewer
      const f = [close, prev, next].filter(b => !b.disabled);
      const k = f.indexOf(document.activeElement);
      e.preventDefault();
      f[(k + (e.shiftKey ? f.length - 1 : 1)) % f.length].focus();
    }
  });

  let x0 = null;
  box.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener("touchend", e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    x0 = null;
    if (Math.abs(dx) > 50) show(at + (dx < 0 ? 1 : -1));
  });
})();
