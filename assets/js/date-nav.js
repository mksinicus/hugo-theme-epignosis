// Epignosis — Date nav (list pages).
// On wide screens the nav is a sticky sidebar: it opens the year group of the
// entry at the top of the viewport. Below 1120px it becomes a top bar, so the
// scroll-driven open/close behaviour is disabled there.
(() => {
  "use strict";

  const asides = document.querySelectorAll(".date-toc");
  if (!asides.length) return;

  const years = Array.from(document.querySelectorAll(".date-toc .date-year"));
  const anchors = Array.from(document.querySelectorAll(".entry-list-item[id^='date-']"));
  if (!years.length || !anchors.length) return;

  const monthLinks = Array.from(document.querySelectorAll(".date-toc a[href^='#date-']"));
  const mq = window.matchMedia("(min-width: 1120px)");
  let wide = mq.matches;

  const yearOf = (anchor) => anchor.id.slice(5, 9);
  const monthOf = (anchor) => anchor.id.slice(5);

  function activeYear() {
    let current = null;
    for (const anchor of anchors) {
      const top = anchor.getBoundingClientRect().top;
      if (top <= 80) current = yearOf(anchor);
      else break;
    }
    return current || yearOf(anchors[0]);
  }

  function currentMonth() {
    let current = null;
    for (const anchor of anchors) {
      if (anchor.getBoundingClientRect().top <= 80) current = monthOf(anchor);
      else break;
    }
    return current || monthOf(anchors[0]);
  }

  function setOpen(el, open) {
    el.classList.toggle("open", open);
    const btn = el.querySelector(".date-year-label");
    if (btn) btn.setAttribute("aria-expanded", open ? "true" : "false");
  }

  function applyMonth(link) {
    for (const l of monthLinks) l.classList.toggle("active", l === link);
  }

  let last = null;
  let lastMonth = null;
  let focusMonthLink = null;
  let focusMonthTimer = 0;
  let focusYear = null;
  let focusYearTimer = 0;

  function setActiveYear(el) {
    for (const y of years) y.classList.toggle("active", y === el);
  }

  function releaseYearLockSoon() {
    clearTimeout(focusYearTimer);
    focusYearTimer = setTimeout(() => {
      focusYear = null;
      last = null;
    }, 200);
  }

  function releaseMonthLockSoon() {
    clearTimeout(focusMonthTimer);
    focusMonthTimer = setTimeout(() => {
      focusMonthLink = null;
      lastMonth = null;
    }, 200);
  }

  function sync() {
    if (!wide) return;
    if (focusYear) {
      // Keep the focused year highlighted while smooth scrolling.
      releaseYearLockSoon();
      return;
    }
    const year = activeYear();
    if (year === last) return;
    last = year;
    for (const el of years) {
      const active = el.dataset.year === year;
      setOpen(el, active);
      el.classList.toggle("active", active);
    }
  }

  function syncMonth() {
    if (!wide) return;
    if (focusMonthLink) {
      // Keep the clicked/focused month highlighted while smooth scrolling.
      releaseMonthLockSoon();
      return;
    }
    const m = currentMonth();
    if (m === lastMonth) return;
    lastMonth = m;
    applyMonth(monthLinks.find((l) => l.getAttribute("href") === "#date-" + m) || null);
  }

  function initWide() {
    const initial = activeYear();
    for (const el of years) {
      const active = el.dataset.year === initial;
      setOpen(el, active);
      el.classList.toggle("active", active);
    }
    last = initial;
    lastMonth = null;
    focusMonthLink = null;
    focusYear = null;
    syncMonth();
  }

  function initNarrow() {
    for (const el of years) {
      setOpen(el, false);
      el.classList.remove("active");
    }
    applyMonth(null);
    last = null;
    lastMonth = null;
    focusMonthLink = null;
    focusYear = null;
  }

  if (wide) initWide();
  else initNarrow();

  // Manual toggle on click works at every width.
  for (const el of years) {
    const btn = el.querySelector(".date-year-label");
    if (!btn) continue;
    btn.addEventListener("click", () => setOpen(el, !el.classList.contains("open")));
  }

  // Focus on a year or month link highlights it; once scrolling settles, scroll wins.
  for (const asideEl of asides) {
    asideEl.addEventListener("focusin", (event) => {
      if (!wide) return;
      const target = event.target;
      const yearEl = target.closest && target.closest(".date-year");
      if (yearEl) {
        focusYear = yearEl;
        last = null;
        setActiveYear(yearEl);
        releaseYearLockSoon();
      }
      const link = target.closest && target.closest("a[href^='#date-']");
      if (!link || !monthLinks.includes(link)) return;
      focusMonthLink = link;
      lastMonth = null;
      applyMonth(link);
      releaseMonthLockSoon();
    });
  }

  mq.addEventListener("change", (event) => {
    wide = event.matches;
    if (wide) initWide();
    else initNarrow();
  });

  // Enable transitions only after the initial state is applied, so the
  // opening on page load is instant; later changes animate.
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      for (const aside of asides) aside.classList.add("ready");
    });
  });

  let ticking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (!wide || ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        sync();
        syncMonth();
      });
    },
    { passive: true }
  );
})();
