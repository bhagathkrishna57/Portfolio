document.addEventListener('DOMContentLoaded', () => {
    // Custom Cursor Logic
    const cursorDot = document.querySelector('[data-cursor-dot]');
    const cursorOutline = document.querySelector('[data-cursor-outline]');

    window.addEventListener('mousemove', function (e) {
        const posX = e.clientX;
        const posY = e.clientY;

        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: "forwards" });
    });

    // Mobile Navigation Toggle
    const hamburger = document.querySelector(".hamburger");
    const navLinks = document.querySelector(".nav-links");

    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        navLinks.classList.toggle("active");
    });

    document.querySelectorAll(".nav-links li a").forEach(n => n.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navLinks.classList.remove("active");
    }));

    // Typing Effect in Hero
    const textElement = document.querySelector('.typing-text');
    const texts = ["Ethical Hacker", "Cybersecurity Student", "CTF Player"];

    const typingDelay = 100;
    const erasingDelay = 50;
    const newTextDelay = 2000;
    let typeIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {
        const currentString = texts[typeIndex];

        if (isDeleting) {
            textElement.textContent = currentString.substring(0, charIndex - 1) + '|';
            charIndex--;
        } else {
            textElement.textContent = currentString.substring(0, charIndex + 1) + '|';
            charIndex++;
        }

        if (!isDeleting && charIndex === currentString.length) {
            isDeleting = true;
            setTimeout(typeEffect, newTextDelay);
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            typeIndex++;
            if (typeIndex >= texts.length) typeIndex = 0;
            setTimeout(typeEffect, 200);
        } else {
            setTimeout(typeEffect, isDeleting ? erasingDelay : typingDelay);
        }
    }

    // Start the typing effect
    setTimeout(typeEffect, 1000);


    // Scroll Animation for Skill Bars
    const skillsSection = document.querySelector('#skills');
    const progressBars = document.querySelectorAll('.progress');

    function showProgress() {
        progressBars.forEach(progressBar => {
            const value = progressBar.style.width;
            progressBar.style.width = 0; // Reset to 0 initially
            // Actually, we want to animate TO the width. 
            // Let's store the target width in a data attribute ideally, 
            // but here it's inline. 
            // Better: 
            progressBar.setAttribute('data-width', value);
            progressBar.style.width = '0%';
        });
    }

    // Initial setup
    showProgress();

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bars = entry.target.querySelectorAll('.progress');
                bars.forEach(bar => {
                    bar.style.width = bar.getAttribute('data-width');
                });
            }
        });
    }, { threshold: 0.5 });

    observer.observe(skillsSection);

    // Smooth scroll for anchor links (already handled by CSS scroll-behavior: smooth, 
    // but just in case for older browsers or complex behaviors)
});
