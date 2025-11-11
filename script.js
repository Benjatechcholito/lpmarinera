// JavaScript for La Marinera Theater Landing Page

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initializeNavigation();
    initializeAnimations();
    initializeModals();
    initializeForms();
    initializeTicketSystem();
    initializeGallery();
    initializeNewsletterForm();
    initializeScrollEffects();
});

// Navigation functionality
function initializeNavigation() {
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-link');

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            if (targetId.startsWith('#')) {
                e.preventDefault();
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Active navigation highlighting
    window.addEventListener('scroll', updateActiveNavigation);
    updateActiveNavigation(); // Initial call
}

function updateActiveNavigation() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    
    let current = '';
    const scrollPosition = window.scrollY + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
}

// Animation functionality
function initializeAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, observerOptions);

    // Observe all fade-in sections
    const fadeElements = document.querySelectorAll('.fade-in-section');
    fadeElements.forEach(element => {
        observer.observe(element);
    });

    // Add fade-in-section class to elements that should animate
    const elementsToAnimate = [
        '.cast-card',
        '.show-card',
        '.gallery-item',
        '.feature-item',
        '.contact-item'
    ];

    elementsToAnimate.forEach(selector => {
        const elements = document.querySelectorAll(selector);
        elements.forEach((element, index) => {
            element.classList.add('fade-in-section');
            element.style.transitionDelay = `${index * 0.1}s`;
        });
    });
}

// Modal functionality
function initializeModals() {
    // Gallery modal
    const galleryModal = document.getElementById('galleryModal');
    const galleryModalImg = document.getElementById('galleryModalImg');

    if (galleryModal && galleryModalImg) {
        galleryModal.addEventListener('show.bs.modal', function(event) {
            const trigger = event.relatedTarget;
            const imgSrc = trigger.getAttribute('data-img-src');
            const imgAlt = trigger.getAttribute('alt');
            
            galleryModalImg.src = imgSrc;
            galleryModalImg.alt = imgAlt;
        });
    }

    // Ticket modal auto-focus
    const ticketModal = document.getElementById('ticketModal');
    if (ticketModal) {
        ticketModal.addEventListener('shown.bs.modal', function() {
            const firstInput = ticketModal.querySelector('select, input');
            if (firstInput) {
                firstInput.focus();
            }
        });
    }
}

// Form functionality
function initializeForms() {
    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
    }

    // Add real-time validation
    const formInputs = document.querySelectorAll('input, textarea, select');
    formInputs.forEach(input => {
        input.addEventListener('blur', validateInput);
        input.addEventListener('input', clearValidation);
    });
}

function handleContactSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const formInputs = e.target.querySelectorAll('input, textarea');
    
    // Validate all inputs
    let isValid = true;
    formInputs.forEach(input => {
        if (!validateInput({ target: input })) {
            isValid = false;
        }
    });

    if (isValid) {
        // Show loading state
        const submitBtn = e.target.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Enviando...';
        submitBtn.disabled = true;

        // Simulate form submission
        setTimeout(() => {
            showAlert('success', '¡Mensaje enviado exitosamente! Te contactaremos pronto.');
            e.target.reset();
            
            // Reset button
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            // Clear validation classes
            formInputs.forEach(input => {
                input.classList.remove('is-valid', 'is-invalid');
            });
        }, 2000);
    } else {
        showAlert('danger', 'Por favor, completa todos los campos correctamente.');
    }
}

function validateInput(e) {
    const input = e.target;
    const value = input.value.trim();
    let isValid = true;
    let errorMessage = '';

    // Clear previous validation
    input.classList.remove('is-valid', 'is-invalid');
    
    // Remove existing feedback
    const existingFeedback = input.parentNode.querySelector('.invalid-feedback, .valid-feedback');
    if (existingFeedback) {
        existingFeedback.remove();
    }

    if (input.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = 'Este campo es obligatorio.';
    } else if (input.type === 'email' && value) {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(value)) {
            isValid = false;
            errorMessage = 'Ingresa un email válido.';
        }
    } else if (input.type === 'tel' && value) {
        const phonePattern = /^[+]?[\d\s\-\(\)]{9,}$/;
        if (!phonePattern.test(value)) {
            isValid = false;
            errorMessage = 'Ingresa un teléfono válido.';
        }
    }

    // Apply validation classes and feedback
    if (value && isValid) {
        input.classList.add('is-valid');
        showInputFeedback(input, 'Correcto', 'valid');
    } else if (!isValid) {
        input.classList.add('is-invalid');
        showInputFeedback(input, errorMessage, 'invalid');
    }

    return isValid;
}

function clearValidation(e) {
    const input = e.target;
    if (input.value.trim() === '') {
        input.classList.remove('is-valid', 'is-invalid');
        const feedback = input.parentNode.querySelector('.invalid-feedback, .valid-feedback');
        if (feedback) {
            feedback.remove();
        }
    }
}

function showInputFeedback(input, message, type) {
    const feedback = document.createElement('div');
    feedback.className = `${type}-feedback`;
    feedback.textContent = message;
    input.parentNode.appendChild(feedback);
}

// Ticket system functionality
function initializeTicketSystem() {
    const showSelect = document.getElementById('showSelect');
    const ticketQuantity = document.getElementById('ticketQuantity');
    const ticketForm = document.getElementById('ticketForm');
    const ticketSummary = document.getElementById('ticketSummary');

    const showPrices = {
        'nov15': 80,
        'nov16': 60,
        'nov22': 45,
        'nov23': 120
    };

    const showNames = {
        'nov15': '15 Nov - Función de Estreno',
        'nov16': '16 Nov - Función Regular',
        'nov22': '22 Nov - Función Matinée',
        'nov23': '23 Nov - Función de Gala'
    };

    // Update ticket summary when selection changes
    function updateTicketSummary() {
        const selectedShow = showSelect.value;
        const selectedQuantity = parseInt(ticketQuantity.value);

        if (selectedShow && selectedQuantity) {
            const price = showPrices[selectedShow];
            const showName = showNames[selectedShow];
            const total = price * selectedQuantity;
            const discount = selectedQuantity >= 4 ? total * 0.1 : 0;
            const finalTotal = total - discount;

            let summaryHTML = `
                <div class="row">
                    <div class="col-8"><strong>Función:</strong></div>
                    <div class="col-4 text-end">${showName}</div>
                </div>
                <div class="row">
                    <div class="col-8">Cantidad de entradas:</div>
                    <div class="col-4 text-end">${selectedQuantity}</div>
                </div>
                <div class="row">
                    <div class="col-8">Precio unitario:</div>
                    <div class="col-4 text-end">S/. ${price}</div>
                </div>
                <div class="row">
                    <div class="col-8">Subtotal:</div>
                    <div class="col-4 text-end">S/. ${total}</div>
                </div>
            `;

            if (discount > 0) {
                summaryHTML += `
                    <div class="row text-success">
                        <div class="col-8">Descuento (10%):</div>
                        <div class="col-4 text-end">-S/. ${discount.toFixed(2)}</div>
                    </div>
                `;
            }

            summaryHTML += `
                <hr>
                <div class="row fw-bold fs-5 text-primary">
                    <div class="col-8">Total:</div>
                    <div class="col-4 text-end">S/. ${finalTotal.toFixed(2)}</div>
                </div>
            `;

            if (selectedQuantity >= 4) {
                summaryHTML += `
                    <div class="mt-2">
                        <small class="text-success">
                            <i class="fas fa-gift me-1"></i>
                            ¡Descuento del 10% aplicado por comprar 4+ entradas!
                        </small>
                    </div>
                `;
            }

            ticketSummary.innerHTML = summaryHTML;
        } else {
            ticketSummary.innerHTML = '<p class="mb-0">Selecciona una función y cantidad para ver el resumen</p>';
        }
    }

    if (showSelect && ticketQuantity) {
        showSelect.addEventListener('change', updateTicketSummary);
        ticketQuantity.addEventListener('change', updateTicketSummary);
    }

    // Handle ticket form submission
    if (ticketForm) {
        ticketForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(e.target);
            const selectedShow = showSelect.value;
            const selectedQuantity = parseInt(ticketQuantity.value);

            if (selectedShow && selectedQuantity) {
                // Show processing state
                const submitBtn = e.target.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerHTML;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Procesando...';
                submitBtn.disabled = true;

                // Simulate payment processing
                setTimeout(() => {
                    const modal = bootstrap.Modal.getInstance(document.getElementById('ticketModal'));
                    modal.hide();
                    
                    showAlert('success', 
                        `¡Compra exitosa! Se han reservado ${selectedQuantity} entrada(s) para ${showNames[selectedShow]}. 
                         Recibirás un email de confirmación pronto.`);
                    
                    // Reset form and button
                    e.target.reset();
                    updateTicketSummary();
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                }, 3000);
            }
        });
    }
}

// Gallery functionality
function initializeGallery() {
    const galleryImages = document.querySelectorAll('.gallery-img');
    
    galleryImages.forEach(img => {
        img.addEventListener('click', function() {
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });

        // Add loading effect
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });

        // Initially hide images for loading effect
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.3s ease';
    });
}

// Newsletter form functionality
function initializeNewsletterForm() {
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = this.querySelector('input[type="email"]');
            const submitBtn = this.querySelector('button[type="submit"]');
            const email = emailInput.value.trim();

            if (email && isValidEmail(email)) {
                // Show loading state
                const originalHTML = submitBtn.innerHTML;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
                submitBtn.disabled = true;

                // Simulate subscription
                setTimeout(() => {
                    showAlert('success', '¡Suscripción exitosa! Gracias por unirte a nuestro newsletter.');
                    emailInput.value = '';
                    
                    // Reset button
                    submitBtn.innerHTML = originalHTML;
                    submitBtn.disabled = false;
                }, 1500);
            } else {
                showAlert('danger', 'Por favor, ingresa un email válido.');
                emailInput.focus();
            }
        });
    }
}

// Scroll effects functionality
function initializeScrollEffects() {
    let ticking = false;

    function updateScrollEffects() {
        const scrollY = window.scrollY;
        
        // Parallax effect for hero section
        const heroSection = document.querySelector('.hero-section');
        if (heroSection) {
            const speed = scrollY * 0.5;
            heroSection.style.transform = `translateY(${speed}px)`;
        }

        ticking = false;
    }

    window.addEventListener('scroll', function() {
        if (!ticking) {
            requestAnimationFrame(updateScrollEffects);
            ticking = true;
        }
    });
}

// Utility functions
function showAlert(type, message) {
    // Remove existing alerts
    const existingAlerts = document.querySelectorAll('.custom-alert');
    existingAlerts.forEach(alert => alert.remove());

    // Create new alert
    const alert = document.createElement('div');
    alert.className = `alert alert-${type} custom-alert position-fixed`;
    alert.style.cssText = `
        top: 100px;
        right: 20px;
        z-index: 9999;
        min-width: 300px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        border-radius: 15px;
        border: none;
        animation: slideInRight 0.5s ease-out;
    `;
    
    alert.innerHTML = `
        <div class="d-flex align-items-center">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'} me-2"></i>
            <span>${message}</span>
            <button type="button" class="btn-close btn-close-white ms-auto" onclick="this.parentElement.parentElement.remove()"></button>
        </div>
    `;

    document.body.appendChild(alert);

    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (alert.parentElement) {
            alert.style.animation = 'slideOutRight 0.5s ease-out';
            setTimeout(() => alert.remove(), 500);
        }
    }, 5000);
}

function isValidEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
}

// Add CSS for alert animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .btn-close-white {
        filter: invert(1) grayscale(100%) brightness(200%);
    }
`;
document.head.appendChild(style);

// Performance optimization
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Initialize tooltips and popovers if Bootstrap is fully loaded
document.addEventListener('DOMContentLoaded', function() {
    if (typeof bootstrap !== 'undefined') {
        // Initialize Bootstrap tooltips
        const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
        tooltipTriggerList.map(function(tooltipTriggerEl) {
            return new bootstrap.Tooltip(tooltipTriggerEl);
        });

        // Initialize Bootstrap popovers
        const popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
        popoverTriggerList.map(function(popoverTriggerEl) {
            return new bootstrap.Popover(popoverTriggerEl);
        });
    }
});

// Add loading screen functionality
window.addEventListener('load', function() {
    // Hide loading screen if exists
    const loadingScreen = document.querySelector('.loading-screen');
    if (loadingScreen) {
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }

    // Add loaded class to trigger animations
    document.body.classList.add('loaded');
});

// Error handling for images
document.addEventListener('error', function(e) {
    if (e.target.tagName === 'IMG') {
        e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="%23f8f9fa"/><text x="50%" y="50%" text-anchor="middle" dy=".3em" fill="%236c757d">Imagen no disponible</text></svg>';
        e.target.alt = 'Imagen no disponible';
    }
}, true);

// Console welcome message
console.log(`
🎭 Bienvenido a La Marinera
=============================
Landing page desarrollada con:
- HTML5 semántico
- Bootstrap 5.3
- JavaScript ES6+
- CSS3 con animaciones
- Responsive design

¡Disfruta del espectáculo! 🎪
`);