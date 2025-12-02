document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.querySelector('.app-bar__nav');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const isExpanded = navMenu.classList.contains('active');
            menuToggle.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');
            menuToggle.innerHTML = isExpanded
                ? '<i class="fas fa-times"></i>'
                : '<i class="fas fa-bars"></i>';

            // Lock body scroll when menu is open
            document.body.style.overflow = isExpanded ? 'hidden' : '';
        });

        // Close menu when a link is clicked
        document.querySelectorAll('.app-bar__nav a').forEach(link => {
            link.addEventListener('click', () => {
                if (navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    menuToggle.setAttribute('aria-expanded', 'false');
                    menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
                    document.body.style.overflow = '';
                }
            });
        });
    }

    // Active Nav Link on Scroll
    const sections = document.querySelectorAll('main section[id]');
    const navLinks = document.querySelectorAll('.app-bar__nav a');

    if ('IntersectionObserver' in window) {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.4
        };

        const sectionObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${id}`) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        }, observerOptions);

        sections.forEach(section => {
            sectionObserver.observe(section);
        });

        // Animate sections on scroll
        const revealElements = document.querySelectorAll(
            '.card, .section-title, .hero-content > *, .features-list-cols li, .about-grid > div'
        );

        revealElements.forEach(el => {
            el.classList.add('reveal');
        });

        const revealObserverOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active'); // only add active, reveal already there
                    observer.unobserve(entry.target);
                }
            });
        }, revealObserverOptions);

        revealElements.forEach(el => revealObserver.observe(el));
    } else {
        // Fallback: show elements without animation
        const revealElements = document.querySelectorAll('.reveal');
        revealElements.forEach(el => {
            el.classList.remove('reveal');
        });
    }

    // FAQ: Close other details when one is opened
    const allDetails = document.querySelectorAll('.faq-item');
    allDetails.forEach(details => {
        details.addEventListener('toggle', () => {
            if (details.open) {
                allDetails.forEach(d => {
                    if (d !== details && d.open) {
                        d.open = false;
                    }
                });
            }
        });
    });
});
