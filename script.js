// Mobile menu functionality
const menuBtn = document.getElementById('menu-btn');
const navbar = document.querySelector('.navbar');
const menuIcon = document.querySelector('.menu-btn i');

menuBtn.addEventListener('click', () => {
    navbar.classList.toggle('active');
    
    // Toggle icon between menu and x
    if (navbar.classList.contains('active')) {
        menuIcon.classList.remove('bx-menu');
        menuIcon.classList.add('bx-x');
    } else {
        menuIcon.classList.remove('bx-x');
        menuIcon.classList.add('bx-menu');
    }
});

// Close mobile menu when clicking a link
document.querySelectorAll('.navbar a').forEach(link => {
    link.addEventListener('click', () => {
        navbar.classList.remove('active');
        menuIcon.classList.remove('bx-x');
        menuIcon.classList.add('bx-menu');
    });
});

// Header scroll effect
const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Update active nav link on scroll
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.navbar a');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});

// Scroll Reveal Animations using Intersection Observer
const observeElements = (elements) => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Optional: Stop observing once animated
                // observer.unobserve(entry.target); 
            }
        });
    }, {
        threshold: 0.1, // Trigger when 10% of element is visible
        rootMargin: '0px 0px -50px 0px' // Slightly before it comes into view
    });

    elements.forEach(el => observer.observe(el));
};

// Select all elements with animation classes
const animatedElements = document.querySelectorAll('.fade-in-up, .slide-in-left, .slide-in-right, .slide-in-bottom');
observeElements(animatedElements);

// Simple Form Validation
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    // Basic validation
    if(name && email && phone && subject && message) {
        // Here you would normally send the data to a server
        
        // Change button text to show success temporarily
        const btn = contactForm.querySelector('button');
        const originalText = btn.innerText;
        
        btn.innerText = 'MESSAGE SENT!';
        btn.style.backgroundColor = '#28a745'; // Green success color
        btn.style.borderColor = '#28a745';
        
        // Reset form
        contactForm.reset();
        
        // Revert button after 3 seconds
        setTimeout(() => {
            btn.innerText = originalText;
            btn.style.backgroundColor = ''; // Reverts to CSS class styles
            btn.style.borderColor = '';
        }, 3000);
    }
});
