(() => {
  const key = "portfolio-language";
  const current = document.documentElement.lang === "en" ? "en" : "pt";
  const requested = new URLSearchParams(window.location.search).get("lang");
  let saved;

  document.querySelectorAll(".language-switch a").forEach((link) => {
    link.addEventListener("click", () => {
      const target = new URL(link.href);
      target.hash = window.location.hash;
      link.href = target.href;
    });
  });

  try {
    saved = localStorage.getItem(key);
  } catch {
    // Language links also work when browser storage is unavailable.
  }

  const explicit = requested === "pt" || requested === "en";
  const language = explicit ? requested : current === "pt" && saved === "en" ? "en" : current;

  try {
    localStorage.setItem(key, language);
  } catch {
    // Keep navigation available without persistence.
  }

  if (language !== current) {
    const target = new URL(language === "en" ? "en.html" : "index.html", window.location.href);
    target.searchParams.set("lang", language);
    target.hash = window.location.hash;
    window.location.replace(target.href);
  }
})();
