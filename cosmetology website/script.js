// --- Mobile Navigation Toggle ---
const hamburger = document.querySelector('.hamburger');
const navbar = document.querySelector('.navbar');
const navLinks = document.querySelectorAll('.nav-links li a');

hamburger.addEventListener('click', () => {
    navbar.classList.toggle('active');
    
    // Toggle Icon
    const icon = hamburger.querySelector('i');
    if (navbar.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
        hamburger.style.color = 'var(--primary-color)';
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
        hamburger.style.color = 'var(--text-dark)';
    }
});

// Close mobile menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (navbar.classList.contains('active')) {
            navbar.classList.remove('active');
            const icon = hamburger.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
            hamburger.style.color = 'var(--text-dark)';
        }
    });
});

// --- Accordion Logic ---
const accordionHeaders = document.querySelectorAll('.accordion-header');

accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
        // Toggle active class on header
        header.classList.toggle('active');
        
        // Handle the panel max height for sliding animation
        const content = header.nextElementSibling;
        
        if (header.classList.contains('active')) {
            content.style.maxHeight = content.scrollHeight + "px";
        } else {
            content.style.maxHeight = 0;
        }
        
        // Optional: Close other accordions in the same doctor card
        // uncomment below if only one accordion should be open at a time
        /*
        const parentAccordion = header.closest('.accordion');
        const siblingHeaders = parentAccordion.querySelectorAll('.accordion-header');
        siblingHeaders.forEach(sibling => {
            if (sibling !== header && sibling.classList.contains('active')) {
                sibling.classList.remove('active');
                sibling.nextElementSibling.style.maxHeight = 0;
            }
        });
        */
    });
});

// Automatically open the first accordion in each doctor card to show some prices by default
window.addEventListener('load', () => {
    const doctorCards = document.querySelectorAll('.doctor-card');
    
    doctorCards.forEach(card => {
        const firstHeader = card.querySelector('.accordion-header');
        if (firstHeader) {
            firstHeader.classList.add('active');
            const content = firstHeader.nextElementSibling;
            content.style.maxHeight = content.scrollHeight + "px";
        }
    });
});

// --- Navbar Scroll Effect ---
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
        navbar.style.padding = '10px 0';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.05)';
        navbar.style.padding = '15px 0';
    }
});

// --- Scroll Reveal Animations ---
document.addEventListener('DOMContentLoaded', () => {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Remove the animation classes after completion so hover CSS works normally
                setTimeout(() => {
                    entry.target.classList.remove('fade-up', 'visible');
                }, 1000);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Select elements to animate
    const elementsToAnimate = document.querySelectorAll('.section-title, .service-card, .team-card, .doctor-card, .ba-card, .insta-card, .social-card, .founder-image, .founder-text, .contact-map');
    
    // Check if element is already in viewport to avoid flickering on load
    elementsToAnimate.forEach((el, index) => {
        // Add stagger delay for grid elements
        if(el.classList.contains('service-card') || el.classList.contains('team-card') || el.classList.contains('social-card') || el.classList.contains('insta-card') || el.classList.contains('ba-card')) {
            // Find index in parent
            let i = Array.prototype.indexOf.call(el.parentNode.children, el);
            el.style.transitionDelay = `${i * 0.15}s`;
        }
        
        el.classList.add('fade-up');
        observer.observe(el);
    });
});
