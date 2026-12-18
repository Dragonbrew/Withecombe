
/* ==========================================================
   ANWEN WHITCOMBE WEBSITE
   MAIN JAVASCRIPT
   File: script.js
   ========================================================== */

/* ==========================================================
   01. WEBSITE SETTINGS
   ========================================================== */

const WEBSITE_EMAIL = "info@anwenwhitcombe.online";

const X_PROFILE_URL = "https://x.com/AnwenWhitcyu";

/* ==========================================================
   02. WAIT FOR HTML TO LOAD
   ========================================================== */

document.addEventListener("DOMContentLoaded", function () {

    "use strict";

    /* ======================================================
       03. PRELOADER
       ====================================================== */

    const preloader = document.getElementById("preloader");

    function hidePreloader() {

        if (preloader) {
            preloader.classList.add("hide");
        }

    }

    // Hide preloader when the page is ready.
    window.addEventListener("load", hidePreloader);

    // Fallback in case the load event has already fired.
    setTimeout(hidePreloader, 2500);

    /* ======================================================
       04. HEADER SCROLL EFFECT
       ====================================================== */

    const siteHeader = document.getElementById("siteHeader");

    function updateHeader() {

        if (!siteHeader) return;

        if (window.scrollY > 40) {
            siteHeader.classList.add("scrolled");
        } else {
            siteHeader.classList.remove("scrolled");
        }

    }

    window.addEventListener("scroll", updateHeader);

    updateHeader();

    /* ======================================================
       05. MOBILE NAVIGATION
       ====================================================== */

    const mobileMenuToggle =
        document.getElementById("mobileMenuToggle");

    const mainNavigation =
        document.getElementById("mainNavigation");

    const navigationLinks =
        document.querySelectorAll(".main-navigation a");

    function openMobileMenu() {

        if (!mobileMenuToggle || !mainNavigation) return;

        mobileMenuToggle.classList.add("active");

        mainNavigation.classList.add("open");

        mobileMenuToggle.setAttribute("aria-expanded", "true");

        mobileMenuToggle.setAttribute(
            "aria-label",
            "Close navigation menu"
        );

        document.body.classList.add("menu-open");

    }

    function closeMobileMenu() {

        if (!mobileMenuToggle || !mainNavigation) return;

        mobileMenuToggle.classList.remove("active");

        mainNavigation.classList.remove("open");

        mobileMenuToggle.setAttribute("aria-expanded", "false");

        mobileMenuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

        document.body.classList.remove("menu-open");

    }

    if (mobileMenuToggle && mainNavigation) {

        mobileMenuToggle.addEventListener("click", function () {

            const isOpen =
                mainNavigation.classList.contains("open");

            if (isOpen) {
                closeMobileMenu();
            } else {
                openMobileMenu();
            }

        });

    }

    // Close the mobile menu after a navigation link is clicked.

    navigationLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            closeMobileMenu();

        });

    });

    // Close menu when Escape is pressed.

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            closeMobileMenu();
        }

    });

    // Close menu if screen changes to desktop size.

    window.addEventListener("resize", function () {

        if (window.innerWidth > 900) {
            closeMobileMenu();
        }

    });

    /* ======================================================
       06. ACTIVE NAVIGATION LINK
       ====================================================== */

    const sections = document.querySelectorAll("main section[id]");

    const navLinks =
        document.querySelectorAll(".main-navigation .nav-link");

    function updateActiveNavigation() {

        let currentSection = "";

        const scrollPosition = window.scrollY + 160;

        sections.forEach(function (section) {

            const sectionTop = section.offsetTop;

            const sectionHeight = section.offsetHeight;

            if (
                scrollPosition >= sectionTop &&
                scrollPosition < sectionTop + sectionHeight
            ) {

                currentSection = section.getAttribute("id");

            }

        });

        navLinks.forEach(function (link) {

            link.classList.remove("active");

            const linkTarget =
                link.getAttribute("href").replace("#", "");

            if (linkTarget === currentSection) {

                link.classList.add("active");

            }

        });

    }

    window.addEventListener("scroll", updateActiveNavigation);

    updateActiveNavigation();

    /* ======================================================
       07. SCROLL REVEAL ANIMATIONS
       ====================================================== */

    const revealElements =
        document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(

            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.12,
                rootMargin: "0px 0px -35px 0px"
            }

        );

        revealElements.forEach(function (element) {

            revealObserver.observe(element);

        });

    } else {

        // Fallback for older browsers.

        revealElements.forEach(function (element) {

            element.classList.add("visible");

        });

    }

    /* ======================================================
       08. FAQ ACCORDION
       ====================================================== */

    const faqItems = document.querySelectorAll(".faq-item");

    const faqQuestions =
        document.querySelectorAll(".faq-question");

    faqQuestions.forEach(function (question) {

        question.addEventListener("click", function () {

            const currentItem = question.closest(".faq-item");

            if (!currentItem) return;

            const currentAnswer =
                currentItem.querySelector(".faq-answer");

            const isAlreadyOpen =
                currentItem.classList.contains("active");

            // Close every FAQ item first.

            faqItems.forEach(function (item) {

                item.classList.remove("active");

                const answer =
                    item.querySelector(".faq-answer");

                const button =
                    item.querySelector(".faq-question");

                if (answer) {
                    answer.style.maxHeight = null;
                }

                if (button) {
                    button.setAttribute("aria-expanded", "false");
                }

            });

            // Open the selected item if it was previously closed.

            if (!isAlreadyOpen && currentAnswer) {

                currentItem.classList.add("active");

                currentAnswer.style.maxHeight =
                    currentAnswer.scrollHeight + "px";

                question.setAttribute("aria-expanded", "true");

            }

        });

    });

    // Recalculate an open FAQ answer when the screen changes size.

    window.addEventListener("resize", function () {

        faqItems.forEach(function (item) {

            if (item.classList.contains("active")) {

                const answer =
                    item.querySelector(".faq-answer");

                if (answer) {

                    answer.style.maxHeight =
                        answer.scrollHeight + "px";

                }

            }

        });

    });

    /* ======================================================
       09. BACK TO TOP BUTTON
       ====================================================== */

    const backToTop =
        document.getElementById("backToTop");

    function updateBackToTop() {

        if (!backToTop) return;

        if (window.scrollY > 450) {

            backToTop.classList.add("show");

        } else {

            backToTop.classList.remove("show");

        }

    }

    window.addEventListener("scroll", updateBackToTop);

    updateBackToTop();

    if (backToTop) {

        backToTop.addEventListener("click", function () {

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        });

    }

    /* ======================================================
       10. AUTOMATIC COPYRIGHT YEAR
       ====================================================== */

    const currentYear =
        document.getElementById("currentYear");

    if (currentYear) {

        currentYear.textContent =
            new Date().getFullYear();

    }

    /* ======================================================
       11. X / TWITTER PROFILE LINKS
       ====================================================== */

    const xLinks = document.querySelectorAll(
        'a[href*="x.com/AnwenWhitcyu"]'
    );

    xLinks.forEach(function (link) {

        link.href = X_PROFILE_URL;

        link.target = "_blank";

        link.rel = "noopener noreferrer";

    });

    /* ======================================================
       12. EMAIL ADDRESS LINKS
       ====================================================== */

    const emailLinks = document.querySelectorAll(
        'a[href^="mailto:"]'
    );

    emailLinks.forEach(function (link) {

        link.href = "mailto:" + WEBSITE_EMAIL;

    });

    /* ======================================================
       13. CONTACT FORM
       ====================================================== */

    const contactForm =
        document.getElementById("contactForm");

    const formStatus =
        document.getElementById("formStatus");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            // Collect form values.

            const fullName =
                document.getElementById("fullName").value.trim();

            const emailAddress =
                document.getElementById("emailAddress").value.trim();

            const bookTitle =
                document.getElementById("bookTitle").value.trim();

            const serviceInterest =
                document.getElementById("serviceInterest").value;

            const message =
                document.getElementById("message").value.trim();

            // Basic validation.

            if (
                !fullName ||
                !emailAddress ||
                !serviceInterest ||
                !message
            ) {

                if (formStatus) {

                    formStatus.textContent =
                        "Please complete all required fields.";

                }

                return;

            }

            // Validate email format.

            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(emailAddress)) {

                if (formStatus) {

                    formStatus.textContent =
                        "Please enter a valid email address.";

                }

                return;

            }

            // Prepare email content.

            const subject =
                encodeURIComponent(
                    "Website Enquiry: " + serviceInterest
                );

            const emailBody = [

                "Hello Anwen,",

                "",

                "I am contacting you through your website.",

                "",

                "Name: " + fullName,

                "Email: " + emailAddress,

                "Book Title: " + (bookTitle || "Not provided"),

                "Service Interest: " + serviceInterest,

                "",

                "Message:",

                message,

                "",

                "Kind regards,",

                fullName

            ].join("\n");

            const encodedBody =
                encodeURIComponent(emailBody);

            const mailtoLink =
                "mailto:" + WEBSITE_EMAIL +
                "?subject=" + subject +
                "&body=" + encodedBody;

            // Open the visitor's default email application.

            if (formStatus) {

                formStatus.textContent =
                    "Opening your email application. Please review and send your message there.";

            }

            window.location.href = mailtoLink;

        });

    }

    /* ======================================================
       14. SMOOTH SCROLL FOR INTERNAL LINKS
       ====================================================== */

    const internalLinks =
        document.querySelectorAll('a[href^="#"]');

    internalLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetID =
                link.getAttribute("href");

            if (!targetID || targetID === "#") return;

            const targetElement =
                document.querySelector(targetID);

            if (targetElement) {

                event.preventDefault();

                targetElement.scrollIntoView({

                    behavior: "smooth",

                    block: "start"

                });

            }

        });

    });

    /* ======================================================
       15. IMAGE FALLBACK
       ====================================================== */

    const websiteImages =
        document.querySelectorAll("img");

    websiteImages.forEach(function (image) {

        image.addEventListener("error", function () {

            image.classList.add("image-load-error");

            image.alt = "Image could not be loaded.";

        });

    });

    /* ======================================================
       16. CONSOLE MESSAGE
       ====================================================== */

    console.log(
        "Anwen Whitcombe website initialized successfully."
    );

    console.log(
        "Contact email: " + WEBSITE_EMAIL
    );

    console.log(
        "X profile: " + X_PROFILE_URL
    );

});                                                                                                  