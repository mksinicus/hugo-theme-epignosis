// Epignosis — code block toolbar.
// Adds a language label plus Toggle Wrap / Copy Code buttons above every
// highlighted code block. Wrap is off by default.
(() => {
  "use strict";

  function languageOf(code) {
    const match = (code.className || "").match(/(?:^|\s)language-([^\s]+)/);
    if (match) return match[1];
    if (code.dataset && code.dataset.lang) return code.dataset.lang;
    return "code";
  }

  function fallbackCopy(text) {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "-1000px";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    if (!ok) throw new Error("copy command failed");
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    fallbackCopy(text);
  }

  function decorate(root) {
    if (root.closest(".code-block")) return;

    const code =
      root.querySelector("code[data-lang]") ||
      root.querySelector("code[class*='language-']") ||
      root.querySelector("pre code") ||
      root.querySelector("code");
    if (!code) return;

    const wrapper = document.createElement("div");
    wrapper.className = "code-block";

    const toolbar = document.createElement("div");
    toolbar.className = "code-toolbar";

    const lang = document.createElement("span");
    lang.className = "code-lang";
    lang.textContent = languageOf(code);

    const actions = document.createElement("span");
    actions.className = "code-actions";

    const wrapButton = document.createElement("button");
    wrapButton.type = "button";
    wrapButton.className = "code-btn";
    wrapButton.textContent = "Toggle Wrap";
    wrapButton.setAttribute("aria-pressed", "false");

    const copyButton = document.createElement("button");
    copyButton.type = "button";
    copyButton.className = "code-btn";
    copyButton.textContent = "Copy Code";

    // Decorative separator: drawn by CSS (::before), no text node to select or copy.
    const separator = document.createElement("span");
    separator.className = "code-sep";
    separator.setAttribute("aria-hidden", "true");

    actions.append(wrapButton, separator, copyButton);
    toolbar.append(lang, actions);

    root.parentNode.insertBefore(wrapper, root);
    wrapper.append(toolbar, root);

    wrapButton.addEventListener("click", () => {
      const on = wrapper.classList.toggle("is-wrap");
      wrapButton.setAttribute("aria-pressed", String(on));
    });

    copyButton.addEventListener("click", () => {
      copyText(code.innerText).then(
        () => {
          copyButton.textContent = "Copied";
          copyButton.classList.add("is-copied");
          window.setTimeout(() => {
            copyButton.textContent = "Copy Code";
            copyButton.classList.remove("is-copied");
          }, 1200);
        },
        () => {
          copyButton.textContent = "Copy failed";
          window.setTimeout(() => {
            copyButton.textContent = "Copy Code";
          }, 1200);
        }
      );
    });
  }

  function init() {
    const roots = [];
    document.querySelectorAll("div.highlight").forEach((el) => roots.push(el));
    document.querySelectorAll("pre").forEach((pre) => {
      if (!pre.closest("div.highlight")) roots.push(pre);
    });
    roots.forEach(decorate);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
