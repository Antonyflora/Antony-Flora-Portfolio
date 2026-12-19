
// =================================
// ANTONY FLORA - PORTFOLIO JAVASCRIPT
// =================================

// Wait until the website is fully loaded
document.addEventListener("DOMContentLoaded", function () {

    // Smooth scrolling for navigation links
    const navigationLinks = document.querySelectorAll(
        'a[href^="#"]'
    );

    navigationLinks.forEach(function (link) {
        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                event.preventDefault();

                targetSection.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });


    // Reveal sections when scrolling
    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {
                    entry.target.classList.add("show-section");
                }

            });

        },
        {
            threshold: 0.15
        }
    );

    sections.forEach(function (section) {
        section.classList.add("hidden-section");
        observer.observe(section);
    });


    // Current year in footer
    const footer = document.querySelector("footer");

    if (footer) {
        footer.innerHTML =
            "<p>© " +
            new Date().getFullYear() +
            " Antony Flora. All Rights Reserved.</p>";
    }


    // Console welcome message
    console.log("Welcome to Antony Flora's Portfolio Website!");

});
