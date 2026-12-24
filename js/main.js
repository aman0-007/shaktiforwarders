/* Behaviour shared by every page: header, mobile menu and scroll animations. */
(() => {
    /* ---------- Header hides on scroll down, returns on scroll up ---------- */

    const nav = document.querySelector(".nav");
    let lastScroll = 0;

    window.addEventListener("scroll", () => {
        const current = Math.max(window.scrollY, 0);
        if (current === lastScroll || nav.classList.contains("is-open")) return;

        document.body.classList.toggle("scroll-down", current > lastScroll);
        document.body.classList.toggle("scroll-up", current > 0 && current < lastScroll);
        lastScroll = current;
    }, { passive: true });

    /* ---------- Mobile menu and services dropdown ---------- */

    const toggle = document.querySelector(".navbar__toggle");
    const dropdown = document.querySelector(".dropdown");
    const tapToOpen = window.matchMedia("(hover: none), (max-width: 768px)");

    toggle.addEventListener("click", () => {
        const open = nav.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", open);
        dropdown.classList.remove("is-open");
    });

    // Without a mouse there is no hover, so tapping "Our Services" opens the list.
    dropdown.querySelector(".nav__link").addEventListener("click", (event) => {
        if (!tapToOpen.matches) return;
        event.preventDefault();
        dropdown.classList.toggle("is-open");
    });

    document.addEventListener("click", (event) => {
        if (!dropdown.contains(event.target)) dropdown.classList.remove("is-open");
    });

    /* ---------- Animations ---------- */

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!window.gsap || !window.ScrollTrigger || reducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);
    gsap.defaults({ ease: "power2.out" });

    // Fade and slide elements up once their section scrolls into view.
    function reveal(targets, { trigger, start = "top 80%", ...options }) {
        if (!document.querySelector(trigger)) return;
        gsap.from(targets, {
            opacity: 0,
            y: 40,
            duration: 0.6,
            ...options,
            scrollTrigger: { trigger, start, once: true },
        });
    }

    reveal(".welcome__text > *", { trigger: ".welcome", start: "top 75%", y: 30, duration: 0.7, stagger: 0.15 });
    reveal(".freight-card", { trigger: ".welcome__cards", stagger: 0.12 });
    reveal(".services .section-title", { trigger: ".services", start: "top 85%", y: 30 });
    reveal(".service-card", { trigger: ".services__grid", duration: 0.5, stagger: 0.1 });
    reveal(".footer", { trigger: ".footer", start: "top 90%" });

    // Header and banner entrance, on pages with <body data-intro>.
    if (document.body.hasAttribute("data-intro")) {
        const banner = document.querySelector(".hero, .page-hero");
        const caption = banner.querySelector(".hero__caption, .page-hero__inner");

        gsap.from(".navbar__logo", { y: "-10%", opacity: 0, duration: 1 });
        if (!tapToOpen.matches) gsap.from(".nav__link", { y: "-100%", opacity: 0, duration: 1, stagger: 0.08 });
        gsap.from(caption.children, { y: 40, opacity: 0, duration: 0.8, stagger: 0.15 });

        // Gentle parallax while the banner scrolls away.
        gsap.to(caption, {
            yPercent: -10,
            scrollTrigger: { trigger: banner, start: "top top", end: "bottom top", scrub: true },
        });
    }

    window.addEventListener("load", () => ScrollTrigger.refresh());
})();
