document.addEventListener('DOMContentLoaded', function() {
    
    // --- 1. Dark Mode Toggle ---
    const darkModeBtn = document.getElementById('darkModeToggle');
    if (darkModeBtn) {
        darkModeBtn.addEventListener('click', function() {
            document.body.classList.toggle('dark-mode');
            if (document.body.classList.contains('dark-mode')) {
                darkModeBtn.textContent = '☀️';
            } else {
                darkModeBtn.textContent = '🌙'; 
            }
        });
    }

    // --- 2. Mobile Menu Toggle (Hamburger Button) ---
    const menuToggle = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function() {
            menuToggle.classList.toggle('is-active');
            navMenu.classList.toggle('active');
        });

        // មុខងារនេះបិទ Menu ពេលចុចលើ Link (លើកលែងតែ Dropdown កុំឱ្យវាបិទលឿនពេក)
        const navLinks = document.querySelectorAll('.nav-menu ul li > a:not(:first-child)');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                // ប្រសិនបើចុចលើ Dropdown យើងការពារមិនឱ្យ Menu បិទវិញទេ
                if(!e.target.closest('.dropdown')) {
                    menuToggle.classList.remove('is-active');
                    navMenu.classList.remove('active');
                }
            });
        });
    }

    // --- 3. Automatic Slideshow ---
    const slides = document.querySelectorAll('.slide');
    let currentSlide = 0;

    function nextSlide() {
        if (slides.length > 0) {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add('active');
        }
    }
    // ប្តូររូបភាពរៀងរាល់ ៤ វិនាទី
    setInterval(nextSlide, 4000);

    // --- 4. Scroll Reveal & Staggered Animations ---
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show'); 
            }
        });
    }, { 
        threshold: 0.1 
    });

    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => observer.observe(el));

});