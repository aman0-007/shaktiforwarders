/* Home page hero slider with a caption per slide. */
(() => {
    if (!window.Swiper) return;

    const captions = [
        {
            title: "Shakti Forwarders pvt. ltd.",
            subtitle: "Cost effective, secure, timely solutions for all shipments",
        },
        {
            title: "Air & Sea Freight Experts",
            subtitle: "Reliable global shipping with end-to-end visibility",
        },
    ];

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const title = document.querySelector(".hero__caption h1");
    const subtitle = document.querySelector(".hero__caption p");

    function showCaption(index) {
        const caption = captions[index % captions.length];
        const setText = () => {
            title.textContent = caption.title;
            subtitle.textContent = caption.subtitle;
        };

        if (!window.gsap || reducedMotion) {
            setText();
            return;
        }

        gsap.to([title, subtitle], {
            opacity: 0,
            duration: 0.2,
            overwrite: true,
            onComplete() {
                setText();
                gsap.fromTo([title, subtitle],
                    { y: 12, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.5, stagger: 0.08 });
            },
        });
    }

    new Swiper(".hero__slider", {
        loop: true,
        effect: "fade",
        fadeEffect: { crossFade: true },
        speed: 900,
        autoplay: reducedMotion ? false : { delay: 3500, disableOnInteraction: false },
        pagination: { el: ".hero .swiper-pagination", clickable: true },
        on: {
            realIndexChange: (swiper) => showCaption(swiper.realIndex),
        },
    });
})();
