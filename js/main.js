/*=================================================
SPOTLESS CLEANING & LOGISTICS SERVICES
Main JavaScript
=================================================*/


/*==============================
PRELOADER
==============================*/

window.addEventListener("load", () => {

    document.getElementById("preloader").style.display = "none";

});


/*==============================
STICKY NAVBAR
==============================*/

window.addEventListener("scroll", () => {

    const nav = document.querySelector(".navbar");

    nav.classList.toggle("active", window.scrollY > 80);

});


/*==============================
HERO SLIDER
==============================*/

new Swiper(".heroSwiper", {

    loop: true,

    speed: 1200,

    effect: "fade",

    autoplay: {

        delay: 5000,

        disableOnInteraction: false

    },

    pagination: {

        el: ".swiper-pagination",

        clickable: true

    }

});


/*==============================
COUNTER ANIMATION
==============================*/

const counters = document.querySelectorAll(".counter");

const statsSection = document.querySelector(".stats");

if (statsSection) {

    const counterObserver = new IntersectionObserver((entries) => {

        if (entries[0].isIntersecting) {

            counters.forEach(counter => {

                const target = +counter.dataset.target;

                let count = 0;

                const speed = target / 120;

                const update = () => {

                    if (count < target) {

                        count += speed;

                        counter.innerHTML = Math.ceil(count);

                        requestAnimationFrame(update);

                    } else {

                        counter.innerHTML = target + "+";

                    }

                };

                update();

            });

            counterObserver.disconnect();

        }

    });

    counterObserver.observe(statsSection);

}


/*==============================
SERVICE CARDS
==============================*/

const serviceSection = document.querySelector(".services");

if (serviceSection) {

    const serviceCards = document.querySelectorAll(".service-card");

    serviceCards.forEach(card => {

        card.style.opacity = "0";

        card.style.transform = "translateY(60px)";

        card.style.transition = ".7s ease";

    });

    const serviceObserver = new IntersectionObserver((entries) => {

        if (entries[0].isIntersecting) {

            serviceCards.forEach((card, index) => {

                setTimeout(() => {

                    card.style.opacity = "1";

                    card.style.transform = "translateY(0)";

                }, index * 120);

            });

        }

    });

    serviceObserver.observe(serviceSection);

}


/*==============================
WHY CHOOSE US
==============================*/

const whySection = document.querySelector(".why-us");

if (whySection) {

    const featureBoxes = document.querySelectorAll(".feature-box");

    featureBoxes.forEach(box => {

        box.style.opacity = "0";

        box.style.transform = "translateY(40px)";

        box.style.transition = ".6s ease";

    });

    const whyObserver = new IntersectionObserver((entries) => {

        if (entries[0].isIntersecting) {

            featureBoxes.forEach((box, index) => {

                setTimeout(() => {

                    box.style.opacity = "1";

                    box.style.transform = "translateY(0)";

                }, index * 120);

            });

        }

    });

    whyObserver.observe(whySection);

}

/*==============================
SCROLL TO TOP
==============================*/

const scrollTopBtn = document.getElementById("scrollTop");

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        scrollTopBtn.style.display = "flex";

    } else {

        scrollTopBtn.style.display = "none";

    }

});

scrollTopBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});