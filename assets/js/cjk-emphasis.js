// Add the CJK emphasis class to pure-CJK emphasized text.
// Only elements whose language context is zh/ja/ko are considered, and every
// non-whitespace character must be Han, kana, or Hangul. Max 100 characters.
(function () {
  const MAX_CJK_CHARS = 100;
  const CJK_CLASS = "\\p{Script_Extensions=Han}\\p{Script_Extensions=Hiragana}\\p{Script_Extensions=Katakana}\\p{Script_Extensions=Hangul}";
  const NON_CJK_RE = new RegExp("[^\\s" + CJK_CLASS + "]", "u");
  const CJK_RE = new RegExp("[" + CJK_CLASS + "]", "gu");

  const ems = document.querySelectorAll(".article-body em:not(.cem)");
  ems.forEach((em) => {
    if (!em.matches(":lang(zh), :lang(ja), :lang(ko)")) return;
    if (em.closest("pre, code")) return;

    const text = em.textContent || "";
    if (!text || NON_CJK_RE.test(text)) return;

    const count = (text.match(CJK_RE) || []).length;
    if (count === 0 || count > MAX_CJK_CHARS) return;

    em.classList.add("cem");
  });
})();
