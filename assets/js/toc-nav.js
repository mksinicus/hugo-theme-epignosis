// Epignosis — Contents TOC scroll spy.
// Highlights the TOC link of the section currently at the top of the viewport.
(() => {
  "use strict";

  const toc = document.querySelector(".toc:not(.date-toc)");
  if (!toc) return;

  const links = Array.from(toc.querySelectorAll('a[href^="#"]'));
  const items = [];
  for (const link of links) {
    const id = decodeURIComponent(link.getAttribute("href").slice(1));
    const target = document.getElementById(id);
    if (target) items.push({ link, target });
  }
  if (!items.length) return;

  let lastId = null;
  let focusLock = null;
  let focusTimer = 0;

  function apply(activeLink) {
    for (const item of items) {
      item.link.classList.toggle("active", item.link === activeLink);
    }
  }

  function releaseLockSoon() {
    clearTimeout(focusTimer);
    focusTimer = setTimeout(() => {
      focusLock = null;
      lastId = null;
    }, 200);
  }

  function sync() {
    if (focusLock) {
      // Keep the focused anchor highlighted while a smooth scroll is in flight.
      releaseLockSoon();
      return;
    }
    let current = null;
    for (const item of items) {
      if (item.target.getBoundingClientRect().top <= 100) current = item;
      else break;
    }
    const id = current ? current.target.id : null;
    if (id === lastId) return;
    lastId = id;
    apply(current ? current.link : null);
  }

  // Focus on a TOC link highlights it; once scrolling settles, the next scroll wins.
  toc.addEventListener("focusin", (event) => {
    const link = event.target.closest && event.target.closest('a[href^="#"]');
    const item = link && items.find((i) => i.link === link);
    if (!item) return;
    focusLock = item;
    lastId = null;
    apply(item.link);
    releaseLockSoon();
  });

  sync();

  let ticking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        sync();
      });
    },
    { passive: true }
  );
})();
