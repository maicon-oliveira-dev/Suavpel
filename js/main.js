(() => {
    "use strict";

    const root = document.documentElement;
    const storageKey = "site-theme";
    const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)");
    const toggle = document.querySelector(".theme-toggle");
    let savedTheme;

    try {
        const theme = localStorage.getItem(storageKey);
        if (theme === "light" || theme === "dark") savedTheme = theme;
    } catch {
        // O tema continua dispon?vel quando o navegador bloqueia o armazenamento.
    }

    function applyTheme(theme) {
        root.dataset.theme = theme;
        toggle?.setAttribute("aria-pressed", String(theme === "dark"));
    }

    function applyPreferredTheme() {
        if (!savedTheme) applyTheme(preferredTheme.matches ? "dark" : "light");
    }

    if (savedTheme) applyTheme(savedTheme);
    applyPreferredTheme();
    preferredTheme.addEventListener("change", applyPreferredTheme);

    if (toggle) {
        toggle.hidden = false;
        toggle.addEventListener("click", () => {
            savedTheme = root.dataset.theme === "dark" ? "light" : "dark";
            applyTheme(savedTheme);
            try {
                localStorage.setItem(storageKey, savedTheme);
            } catch {
                // A escolha permanece ativa nesta p?gina.
            }
        });
    }

    const header = document.querySelector(".site-header");
    if (header) {
        function updateHeader() {
            header.classList.toggle("site-header--scrolled", window.scrollY > 10);
        }

        updateHeader();
        window.addEventListener("scroll", updateHeader, { passive: true });
    }
})();
