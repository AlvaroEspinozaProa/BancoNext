(() => {
    const sidebar = document.getElementById("navegacion-principal");
    const toggle = document.querySelector(".menu-toggle");
    const close = document.querySelector(".menu-close");
    const backdrop = document.querySelector(".menu-backdrop");
    if (!sidebar || !toggle || !close || !backdrop) return;

    const mobile = window.matchMedia("(max-width: 900px)");
    let open = false;
    document.documentElement.classList.add("menu-ready");

    function updateLabels() {
        const english = document.documentElement.lang === "en";
        toggle.setAttribute("aria-label", english ? "Open menu" : "Abrir menú");
        close.setAttribute("aria-label", english ? "Close menu" : "Cerrar menú");
        sidebar.querySelector('label[for="idioma"]').textContent = english ? "Language" : "Idioma";
    }

    function render(restoreFocus = false) {
        const isOpen = mobile.matches && open;
        document.body.classList.toggle("menu-abierto", isOpen);
        sidebar.inert = mobile.matches && !isOpen;
        sidebar.setAttribute("aria-hidden", String(mobile.matches && !isOpen));
        toggle.setAttribute("aria-expanded", String(isOpen));
        backdrop.hidden = !isOpen;
        if (isOpen) close.focus();
        else if (restoreFocus && mobile.matches) toggle.focus();
    }

    toggle.addEventListener("click", () => { open = true; render(); });
    close.addEventListener("click", () => { open = false; render(true); });
    backdrop.addEventListener("click", () => { open = false; render(true); });
    sidebar.querySelectorAll(".menu a").forEach(link => link.addEventListener("click", () => {
        if (mobile.matches) { open = false; render(true); }
    }));
    document.addEventListener("keydown", event => {
        if (!open || !mobile.matches) return;
        if (event.key === "Escape") { open = false; render(true); return; }
        if (event.key !== "Tab") return;
        const items = [...sidebar.querySelectorAll("a[href], button:not([disabled]), select:not([disabled])")];
        const first = items[0], last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    });
    mobile.addEventListener("change", () => { open = false; render(); });
    document.addEventListener("idiomaCambiado", updateLabels);
    updateLabels();
    render();
})();
