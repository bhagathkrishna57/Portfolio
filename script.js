document.addEventListener('DOMContentLoaded', () => {
    // Force scroll to top on refresh
    if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    // Custom Cursor Logic (Only for mouse users)
    const cursorDot = document.querySelector('[data-cursor-dot]');
    const cursorOutline = document.querySelector('[data-cursor-outline]');

    if (window.matchMedia("(pointer: fine)").matches) {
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
    } else {
        cursorDot.style.display = 'none';
        cursorOutline.style.display = 'none';
    }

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

    // Apple-style Scroll Animation Logic
    const stickyContainer = document.querySelector('.sticky-container');
    const scrollScaleTarget = document.querySelector('.scroll-scale-target');
    const revealTexts = document.querySelectorAll('.reveal-text');

    window.addEventListener('scroll', () => {
        if (!stickyContainer) return;

        const containerRect = stickyContainer.getBoundingClientRect();
        const containerTop = containerRect.top;
        const containerHeight = containerRect.height;
        const viewportHeight = window.innerHeight;

        // Calculate progress (0 to 1) within the sticky container
        let progress = -containerTop / (containerHeight - viewportHeight);
        progress = Math.max(0, Math.min(1, progress));

        // 1. Scale and Rotate the Cyber Shield based on scroll
        if (scrollScaleTarget) {
            const scale = 1 + progress * 5; // Scales from 1x to 6x
            const opacity = 1 - (progress * 1.5); // Fades out as it zooms in
            const rotate = progress * 45; // Subtle rotate

            scrollScaleTarget.style.transform = `scale(${scale}) rotate(${rotate}deg)`;
            scrollScaleTarget.style.opacity = opacity > 0 ? opacity : 0;
        }

        // 2. Reveal texts at specific milestones
        revealTexts.forEach((text, index) => {
            const milestone = (index + 1) * 0.25; // Reveal at 25%, 50%, etc.
            if (progress > milestone - 0.1 && progress < milestone + 0.3) {
                text.classList.add('visible');
            } else {
                text.classList.remove('visible');
            }
        });
    });

    // Back to Top Logic
    const backToTopBtn = document.querySelector('#back-to-top');
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 800) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});
