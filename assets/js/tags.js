// Toggle between tag cloud and count-sorted tag table.
(function () {
  const buttons = document.querySelectorAll(".tag-view-btn");
  const panels = document.querySelectorAll("[data-tag-view-panel]");
  if (!buttons.length || !panels.length) return;

  function show(view) {
    buttons.forEach((button) => {
      const active = button.dataset.tagView === view;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    panels.forEach((panel) => {
      panel.classList.toggle("is-hidden", panel.dataset.tagViewPanel !== view);
    });
  }

  buttons.forEach((button) => {
    button.addEventListener("click", () => show(button.dataset.tagView));
  });
})();
