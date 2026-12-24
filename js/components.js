/*
 * Shared page sections as custom elements, filled from js/config.js:
 *   <site-header>  <site-footer>  <tagline-band>  <services-grid>
 *
 * Loaded in <head> so each section renders as the browser reaches its tag.
 */
(() => {
    // Site root worked out from this file's own URL, so links are correct from
    // any page depth, in a sub-folder, or opened straight from disk.
    const root = new URL("..", document.currentScript.src);
    const url = (path) => new URL(path, root).href;

    const each = (items, template) => items.map(template).join("");
    const linked = (text, href) => (href ? `<a href="${href}">${text}</a>` : text);

    function define(tag, template) {
        customElements.define(tag, class extends HTMLElement {
            connectedCallback() {
                this.innerHTML = template();
            }
        });
    }

    const navItem = ({ label, href, dropdown }) => {
        // Service pages count as part of "Our Services".
        const page = location.pathname;
        const current = new URL(url(href)).pathname === page || (dropdown && page.includes("/pages/services/"));
        const attributes = `class="nav__link" href="${url(href)}"${current ? ' aria-current="page"' : ""}`;

        if (!dropdown) return `<a ${attributes}>${label}</a>`;
        return `
            <div class="dropdown">
                <a ${attributes}>${label}<i class="nav__chevron ri-arrow-down-s-line"></i></a>
                <div class="dropdown__menu">
                    ${each(SITE.services, (s) => `<a href="${url(s.href)}">${s.name}</a>`)}
                </div>
            </div>`;
    };

    define("site-header", () => `
        <header class="header">
            <div class="topbar">
                <div class="topbar__contacts">
                    <div class="topbar__contact">
                        <i class="ri-phone-fill"></i>
                        <a href="tel:${SITE.phone.replace(/\s/g, "")}">${SITE.phone}</a>
                    </div>
                    <div class="topbar__contact">
                        <i class="ri-mail-fill"></i>
                        <a href="mailto:${SITE.email}">${SITE.email}</a>
                    </div>
                </div>
                <p>${SITE.company.headerLicense}</p>
            </div>
            <div class="navbar">
                <a class="navbar__logo" href="${url("index.html")}">
                    <img src="${url("assets/images/logo.jpg")}" alt="${SITE.company.name}">
                </a>
                <nav class="nav">${each(SITE.nav, navItem)}</nav>
                <a class="navbar__call" href="tel:${SITE.phone.replace(/\s/g, "")}" aria-label="Call us">
                    <i class="ri-phone-fill"></i>
                </a>
                <button class="navbar__toggle" type="button" aria-label="Toggle menu" aria-expanded="false">
                    <i class="ri-menu-line"></i>
                </button>
            </div>
        </header>`);

    define("site-footer", () => `
        <footer class="footer">
            <div class="footer__columns">
                <div>
                    <h2 class="footer__brand">${SITE.company.name}</h2>
                    <p class="footer__role">${SITE.company.role}</p>
                    <p class="footer__about">${SITE.company.about}</p>
                </div>
                <div>
                    <h3 class="footer__title">Contact Information</h3>
                    ${each(SITE.contacts, (c) => `
                        <div class="footer__contact">
                            <i class="${c.icon}"></i>
                            <div>
                                <h4>${linked(c.text, c.href)}</h4>
                                ${c.label ? `<p>${c.label}</p>` : ""}
                            </div>
                        </div>`)}
                </div>
                <div>
                    <h3 class="footer__title">Our Offices</h3>
                    ${each(SITE.offices, (o) => `
                        <div class="footer__office">
                            <h4>${o.name}</h4>
                            <p>${o.address}</p>
                            ${o.phone ? `<p><i class="ri-phone-fill"></i>${o.phone}</p>` : ""}
                            <p><i class="ri-mail-fill"></i>${linked(o.email, `mailto:${o.email}`)}</p>
                        </div>`)}
                </div>
                <div>
                    <h3 class="footer__title">Licenses</h3>
                    ${each(SITE.licenses, (l) => `
                        <div class="footer__license">
                            <h4>${l.name}</h4>
                            <p>${l.number}</p>
                        </div>`)}
                </div>
            </div>
            <div class="footer__bottom">
                <p>${SITE.company.copyright}</p>
                <div class="footer__social">
                    ${each(SITE.social, (s) => `<a href="${s.href}" aria-label="${s.name}"><i class="${s.icon}"></i></a>`)}
                </div>
            </div>
        </footer>`);

    define("tagline-band", () => `
        <section class="tagline">
            <div class="tagline__inner">
                <div>
                    <h2>${SITE.company.name}</h2>
                    <p>${SITE.company.tagline}</p>
                </div>
                <a class="btn btn--solid" href="${url("pages/contact.html")}">Contact Us</a>
            </div>
        </section>`);

    define("services-grid", () => `
        <section class="services" id="services">
            <h2 class="section-title">Our Main Services</h2>
            <div class="services__grid">
                ${each(SITE.services.filter((s) => s.summary), (s) => `
                    <a class="service-card" href="${url(s.href)}">
                        <div class="service-card__icon"><i class="${s.icon}"></i></div>
                        <h3>${s.name}</h3>
                        <p>${s.summary}</p>
                        <span class="service-card__more">Learn more <i class="ri-arrow-right-line"></i></span>
                    </a>`)}
            </div>
        </section>`);
})();
