
document.addEventListener("DOMContentLoaded", function () {

    // Mobile navigation
    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.getElementById("navLinks");

    menuBtn.addEventListener("click", function () {
        navLinks.classList.toggle("show");
    });

    // Close menu after clicking a link
    document.querySelectorAll(".nav-links a").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("show");
        });
    });

    // Dark and light theme
    const themeToggle = document.getElementById("themeToggle");

    try {
        if (localStorage.getItem("veni-theme") === "light") {
            document.body.classList.add("light-mode");
            themeToggle.textContent = "🌙";
        }
    } catch (error) {
        console.log("Theme storage is unavailable.");
    }

    themeToggle.addEventListener("click", function () {
        document.body.classList.toggle("light-mode");

        const isLight = document.body.classList.contains("light-mode");
        themeToggle.textContent = isLight ? "🌙" : "☀";

        try {
            localStorage.setItem("veni-theme", isLight ? "light" : "dark");
        } catch (error) {
            console.log("Could not save theme.");
        }
    });

    // Typing effect
    const typing = document.getElementById("typing");
    const words = [
        "College Student",
        "Web Developer",
        "Creative Learner",
        "Future Professional"
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeEffect() {
        const currentWord = words[wordIndex];

        if (deleting) {
            charIndex--;
        } else {
            charIndex++;
        }

        typing.textContent = currentWord.substring(0, charIndex);

        let speed = deleting ? 60 : 110;

        if (!deleting && charIndex === currentWord.length) {
            deleting = true;
            speed = 1200;
        } else if (deleting && charIndex === 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            speed = 400;
        }

        setTimeout(typeEffect, speed);
    }

    typeEffect();

    // Scroll reveal animation
    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        revealElements.forEach(function (element) {
            revealObserver.observe(element);
        });
    } else {
        revealElements.forEach(function (element) {
            element.classList.add("active");
        });
    }

    // Skill progress bars
    const progressBars = document.querySelectorAll(".progress-bar");

    if ("IntersectionObserver" in window) {
        const skillObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    const bar = entry.target;
                    bar.style.width = bar.dataset.width;
                    skillObserver.unobserve(bar);
                }
            });
        }, { threshold: 0.5 });

        progressBars.forEach(function (bar) {
            skillObserver.observe(bar);
        });
    } else {
        progressBars.forEach(function (bar) {
            bar.style.width = bar.dataset.width;
        });
    }

    // Contact form validation
    const contactForm = document.getElementById("contactForm");
    const formMessage = document.getElementById("formMessage");

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (name.length < 2) {
            formMessage.textContent = "Please enter a valid name.";
            return;
        }

        if (!emailPattern.test(email)) {
            formMessage.textContent = "Please enter a valid email address.";
            return;
        }

        if (message.length < 10) {
            formMessage.textContent = "Message must contain at least 10 characters.";
            return;
        }

        formMessage.textContent =
            "Thank you, " + name + "! Your form has been validated.";

        contactForm.reset();
    });

    // Automatic footer year
    document.getElementById("year").textContent = new Date().getFullYear();

});
