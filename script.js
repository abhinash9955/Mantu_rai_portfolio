"use strict";

/* =====================================================
   DOM
====================================================== */

const body = document.body;

const preloader = document.getElementById("preloader");
const header = document.getElementById("header");

const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

const backToTop = document.getElementById("backToTop");

const navLinks = document.querySelectorAll(".nav-link");
const revealElements = document.querySelectorAll(".reveal");

const sections = document.querySelectorAll("main section[id]");

const yearElement = document.getElementById("year");


/* =====================================================
   PRELOADER
====================================================== */

function hidePreloader() {
    if (!preloader) return;

    preloader.classList.add("loaded");

    setTimeout(() => {
        preloader.remove();
    }, 800);
}

window.addEventListener("load", () => {
    setTimeout(hidePreloader, 700);
});


/* =====================================================
   MOBILE MENU
====================================================== */

function closeMenu() {
    if (!navbar || !menuToggle) return;

    navbar.classList.remove("open");
    menuToggle.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");

    body.classList.remove("menu-open");
}


function openMenu() {
    if (!navbar || !menuToggle) return;

    navbar.classList.add("open");
    menuToggle.classList.add("active");

    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close navigation");

    body.classList.add("menu-open");
}


if (menuToggle) {
    menuToggle.addEventListener("click", () => {

        const isOpen = navbar.classList.contains("open");

        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }

    });
}


/* =====================================================
   CLOSE MOBILE MENU AFTER CLICK
====================================================== */

navLinks.forEach(link => {

    link.addEventListener("click", () => {
        closeMenu();
    });

});


/* =====================================================
   ESCAPE KEY
====================================================== */

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeMenu();
    }

});


/* =====================================================
   HEADER SCROLL EFFECT
====================================================== */

function updateHeader() {

    if (!header) return;

    if (window.scrollY > 40) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }

}

window.addEventListener("scroll", updateHeader, {
    passive: true
});

updateHeader();


/* =====================================================
   SCROLL REVEAL
====================================================== */

const revealObserver = new IntersectionObserver(
    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                revealObserver.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
    }
);


revealElements.forEach(element => {
    revealObserver.observe(element);
});


/* =====================================================
   ACTIVE NAVIGATION
====================================================== */

const sectionObserver = new IntersectionObserver(
    entries => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) {
                return;
            }

            const currentId = entry.target.getAttribute("id");

            navLinks.forEach(link => {

                const href = link.getAttribute("href");

                link.classList.toggle(
                    "active",
                    href === `#${currentId}`
                );

            });

        });

    },
    {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0
    }
);


sections.forEach(section => {
    sectionObserver.observe(section);
});


/* =====================================================
   SMOOTH SCROLL
====================================================== */

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", event => {

        const targetId = link.getAttribute("href");

        if (
            !targetId ||
            targetId === "#" ||
            targetId.length < 2
        ) {
            return;
        }

        const target = document.querySelector(targetId);

        if (!target) return;

        event.preventDefault();

        const headerHeight = header
            ? header.offsetHeight
            : 0;

        const targetPosition =
            target.getBoundingClientRect().top +
            window.scrollY -
            headerHeight;

        window.scrollTo({
            top: targetPosition,
            behavior: "smooth"
        });

    });

});


/* =====================================================
   BACK TO TOP
====================================================== */

function updateBackToTop() {

    if (!backToTop) return;

    if (window.scrollY > 600) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }

}

window.addEventListener("scroll", updateBackToTop, {
    passive: true
});

updateBackToTop();


if (backToTop) {

    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


/* =====================================================
   CURRENT YEAR
====================================================== */

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


/* =====================================================
   CLOSE MENU WHEN CLICKING OUTSIDE
====================================================== */

document.addEventListener("click", event => {

    if (!navbar || !menuToggle) return;

    const clickedInsideNavbar =
        navbar.contains(event.target);

    const clickedMenuButton =
        menuToggle.contains(event.target);

    if (
        navbar.classList.contains("open") &&
        !clickedInsideNavbar &&
        !clickedMenuButton
    ) {
        closeMenu();
    }

});


/* =====================================================
   RESIZE HANDLING
====================================================== */

window.addEventListener("resize", () => {

    if (window.innerWidth > 900) {
        closeMenu();
    }

});


/* =====================================================
   IMAGE FALLBACK
====================================================== */

document.querySelectorAll("img").forEach(image => {

    image.addEventListener("error", () => {

        image.style.background =
            "linear-gradient(135deg, #0b1726, #162a42)";

        image.style.objectFit = "contain";

        image.alt = "Mantu Rai Legal Chambers";

    });

});


/* =====================================================
   STAGGER CARD REVEALS
====================================================== */

document
    .querySelectorAll(
        ".services-grid .reveal, " +
        ".experience-grid .reveal, " +
        ".process-grid .reveal, " +
        ".trust-grid .reveal"
    )
    .forEach((element, index) => {

        element.style.transitionDelay =
            `${Math.min(index * 80, 400)}ms`;

    });