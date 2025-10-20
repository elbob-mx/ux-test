// Archivo: script.js (FINAL Y FORZADO)

document.addEventListener("DOMContentLoaded", () => {
    // Asegurar que el ScrollToPlugin de GSAP esté registrado.
    if (typeof gsap !== "undefined" && typeof ScrollToPlugin !== "undefined") {
        gsap.registerPlugin(ScrollToPlugin);
    } else {
        console.error(
            "GSAP o ScrollToPlugin no se cargaron correctamente. La animación no funcionará."
        );
    }

    // ===================================================
    // 1. LÓGICA DE CAMBIO DE TEMA (FORZADA CON CLASES SIMPLES)
    // ===================================================

    const themeToggle = document.getElementById("theme-toggle");
    const body = document.body;
    const cvButton = document.getElementById("cv-button");

    const DARK_THEME_CLASS = "dark-theme";
    const LIGHT_THEME_CLASS = "light-theme";

    const TEXT_DARK = "text-white";
    const TEXT_LIGHT = "text-gray-900";

    function toggleTheme() {
        const isDark = body.classList.toggle(DARK_THEME_CLASS);

        // Sincronizar el localStorage
        const newTheme = isDark ? "dark" : "light";
        localStorage.setItem("theme", newTheme);
        body.setAttribute("data-theme", newTheme);

        // Manejar la clase complementaria (light-theme)
        if (isDark) {
            body.classList.remove(LIGHT_THEME_CLASS);
            // Inversión de texto del botón
            if (cvButton) {
                cvButton.classList.remove(TEXT_LIGHT);
                cvButton.classList.add(TEXT_DARK);
            }
        } else {
            body.classList.add(LIGHT_THEME_CLASS);
            // Restaurar texto del botón
            if (cvButton) {
                cvButton.classList.remove(TEXT_DARK);
                cvButton.classList.add(TEXT_LIGHT);
            }
        }
    }

    // Inicializa el tema
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
        body.classList.add(DARK_THEME_CLASS);
        body.setAttribute("data-theme", "dark");
        if (cvButton) {
            cvButton.classList.add(TEXT_DARK);
            cvButton.classList.remove(TEXT_LIGHT);
        }
    } else {
        body.classList.add(LIGHT_THEME_CLASS);
        body.setAttribute("data-theme", "light");
        if (cvButton) {
            cvButton.classList.add(TEXT_LIGHT);
            cvButton.classList.remove(TEXT_DARK);
        }
    }

    // Conecta el evento de clic
    if (themeToggle) {
        themeToggle.addEventListener("click", toggleTheme);
    }

    // ===================================================
    // 2. LÓGICA DE SCROLL SEGMENTADO CON GSAP (Sin Cambios)
    // ===================================================
    // ... (Mantén el código GSAP aquí) ...
    const sections = gsap.utils.toArray(".section-page");
    let currentSection = 0;
    let isAnimating = false;

    function goToSection(index) {
        if (isAnimating || index < 0 || index >= sections.length) return;
        isAnimating = true;
        currentSection = index;

        gsap.to(window, {
            scrollTo: {
                y: sections[currentSection],
                autoKill: false,
            },
            duration: 1.2,
            ease: "power2.inOut",
            onComplete: () => {
                isAnimating = false;
            },
        });
    }

    window.addEventListener("wheel", (e) => {
        if (isAnimating) return;
        if (e.deltaY > 5) {
            goToSection(currentSection + 1);
        } else if (e.deltaY < -5) {
            goToSection(currentSection - 1);
        }
    });

    window.addEventListener("keydown", (e) => {
        if (isAnimating) return;
        if (e.key === "ArrowDown" || e.key === "PageDown") {
            e.preventDefault();
            goToSection(currentSection + 1);
        } else if (e.key === "ArrowUp" || e.key === "PageUp") {
            e.preventDefault();
            goToSection(currentSection - 1);
        }
    });

    document.querySelector('a[href="#section-1"]').addEventListener("click", (e) => {
        e.preventDefault();
        goToSection(1);
    });

    window.requestAnimationFrame(() => {
        let currentScroll = window.scrollY;
        sections.forEach((section, index) => {
            if (currentScroll >= section.offsetTop - window.innerHeight / 2) {
                currentSection = index;
            }
        });
    });
});
