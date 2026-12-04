/* =========================================================
   SAMARTH KORE - PORTFOLIO JAVASCRIPT
   ========================================================= */


/* =========================
   MOBILE MENU
   ========================= */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");


if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", () => {

        navMenu.classList.toggle("active");

        const isOpen =
            navMenu.classList.contains("active");

        menuToggle.setAttribute(
            "aria-label",
            isOpen
                ? "Close navigation"
                : "Open navigation"
        );

    });


    /* Close menu after clicking a link */

    const navLinks =
        navMenu.querySelectorAll("a");

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            navMenu.classList.remove("active");

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation"
            );

        });

    });

}


/* =========================
   CONTACT FORM
   ========================= */

const contactForm =
    document.getElementById("contactForm");


if (contactForm) {

    contactForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();

            const name =
                document.getElementById("name").value;

            alert(
                `Thank you, ${name}! Your message has been received.`
            );

            contactForm.reset();

        }
    );

}


/* =========================
   ACTIVE NAVIGATION
   ========================= */

const sections =
    document.querySelectorAll("section[id]");

const navigationLinks =
    document.querySelectorAll(".nav-menu a");


function updateActiveNavigation() {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 120;

        const sectionHeight =
            section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY <
                sectionTop + sectionHeight
        ) {

            currentSection =
                section.getAttribute("id");

        }

    });


    navigationLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            `#${currentSection}`
        ) {

            link.classList.add("active");

        }

    });

}


window.addEventListener(
    "scroll",
    updateActiveNavigation
);

window.addEventListener(
    "load",
    updateActiveNavigation
);


/* =========================
   PHOTO ERROR CHECK
   ========================= */

const profileImage =
    document.querySelector(".profile-image");


if (profileImage) {

    profileImage.addEventListener(
        "error",
        () => {

            console.error(
                "Profile image could not be loaded. Check assets/profile.jpg"
            );

        }
    );

}


/* =========================
   CURRENT YEAR
   ========================= */

const currentYear =
    new Date().getFullYear();

const footerYear =
    document.querySelector(".footer-bottom p");


if (footerYear) {

    footerYear.innerHTML =
        `© ${currentYear} Samarth Kore. Built with a passion for cybersecurity.`;

}