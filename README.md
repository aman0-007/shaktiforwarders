# Shakti Forwarders website

Plain HTML, CSS and JavaScript. No build step: open `index.html`, or upload the
contents of this folder to the web root (`public_html` on Hostinger).

## Structure

    index.html, pages/          Page content. URLs match the original site.
    css/base.css                Fonts, colours, reset
    css/layout.css              Header and footer
    css/components.css          Page banner, buttons, tagline band, services grid
    css/pages/                  Styles for one page type each
    js/config.js                Company details, menu, services list
    js/components.js            <site-header> <site-footer> <tagline-band> <services-grid>
    js/main.js                  Menu, header scroll behaviour, animations
    js/pages/                   Home slider, contact form
    assets/                     Fonts, images and icons (favicon.ico sits in the root)

## Common changes

- **Phone, email, footer addresses, licences, social links:** `js/config.js`.
  The contact page's address block is in `pages/contact.html`.
- **Colours and fonts:** the variables at the top of `css/base.css`.
- **New service:** copy a file in `pages/services/`, edit its content, then add it
  to `services` in `js/config.js`. Give it an `icon` and `summary` to show it in the grid.
- **Contact form:** it opens the visitor's email app. To send directly, replace
  `openEmail()` in `js/pages/contact.js` with a request to a form service.

GSAP, Swiper and Remix Icon load from public CDNs.
