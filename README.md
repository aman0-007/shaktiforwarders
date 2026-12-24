<div align="center">

<img src="assets/images/logo.jpg" alt="Shakti Forwarders Pvt. Ltd. logo" width="360">

# Shakti Forwarders

**Cost effective, secure and timely shipping solutions**

A fast, responsive website for a custom clearing and freight forwarding company in Mumbai and Kandla Mundra, India.

[![Deployment status](https://github.com/aman0-007/shaktiforwarders/actions/workflows/pages/pages-build-deployment/badge.svg)](https://github.com/aman0-007/shaktiforwarders/actions/workflows/pages/pages-build-deployment)
[![License: all rights reserved](https://img.shields.io/badge/license-all%20rights%20reserved-red)](LICENSE)

**[View the live site](https://aman0-007.github.io/shaktiforwarders/)**<br>
The company's own domain is [shaktiforwarders.com](https://shaktiforwarders.com)

![Shakti Forwarders website on desktop and mobile](docs/banner.jpg)

</div>

> [!IMPORTANT]
> This is a real business, not a demo or template. The company name, logo, people,
> phone numbers, emails, addresses, licence numbers and client names are real.
> Please don't copy them, use them as sample data, or contact anyone listed for
> anything other than genuine business enquiries.

## Features

- 13 responsive pages: home, about, clients, contact, services and eight service pages
- Header, footer, tagline and services grid defined once and shared by every page
- Company details, menu and services list edited in a single file
- Hero slider and scroll animations that respect the visitor's reduced-motion setting
- Contact form that opens the visitor's email app with the enquiry filled in

## Screenshots

| Home | Service page |
| --- | --- |
| ![Home page](docs/home-desktop.jpg) | ![Sea Freight page](docs/service-desktop.jpg) |

| Clients | Contact |
| --- | --- |
| ![Clients page](docs/clients-desktop.jpg) | ![Contact page](docs/contact-desktop.jpg) |

| Home on mobile | About on mobile | Contact on mobile |
| --- | --- | --- |
| ![Home page on a phone](docs/home-mobile.jpg) | ![About page on a phone](docs/about-mobile.jpg) | ![Contact page on a phone](docs/contact-mobile.jpg) |

## Built with

HTML, CSS and JavaScript, with no framework and no build step.
[GSAP](https://gsap.com), [Swiper](https://swiperjs.com) and
[Remix Icon](https://remixicon.com) load from public CDNs.

## Run it locally

```bash
git clone https://github.com/aman0-007/shaktiforwarders.git
```

Then open `index.html` in a browser.

## Project structure

```text
index.html              Home page
pages/                  About, clients, contact, services
pages/services/         One page per service
css/base.css            Fonts, colours, reset
css/layout.css          Header and footer
css/components.css      Page banner, buttons, tagline band, services grid
css/pages/              Styles for one page type each
js/config.js            Company details, menu, services list
js/components.js        <site-header> <site-footer> <tagline-band> <services-grid>
js/main.js              Menu, header scroll behaviour, animations
js/pages/               Home slider, contact form
assets/                 Fonts, images and icons
docs/                   Images for this README (not part of the website)
```

## Common changes

| To change | Edit |
| --- | --- |
| Phone, email, footer addresses, licences, social links | `js/config.js` |
| Address block on the contact page | `pages/contact.html` |
| Colours and fonts | Variables at the top of `css/base.css` |
| Contact form delivery | `openEmail()` in `js/pages/contact.js` |

**Adding a service:** copy a file in `pages/services/`, edit its content, then add it
to `services` in `js/config.js`. Give it an `icon` and `summary` to show it in the grid.

## Deployment

Upload `index.html`, `favicon.ico`, `robots.txt`, `sitemap.xml`, `assets/`, `css/`, `js/`
and `pages/` to the web root (`public_html` on Hostinger). The other files are only for
this repository.

When adding a page, copy the `<title>`, description, canonical and `og:` tags, update them,
and add its address to `sitemap.xml`. The company details Google reads are in the
`application/ld+json` block in `index.html`.

## License

All rights reserved. This code is public for viewing only and is not open source.
See [LICENSE](LICENSE).
