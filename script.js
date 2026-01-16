// ==================== SMOOTH SCROLL ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==================== NAVBAR SCROLL EFFECT ====================
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// ==================== MOBILE MENU ====================
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        mobileMenuToggle.classList.toggle('active');
    });
}

// ==================== INTERSECTION OBSERVER FOR ANIMATIONS ====================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar elementos para animaciones
document.querySelectorAll('.tech-card, .project-card, .info-card, .highlight-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease-out';
    observer.observe(el);
});

// ==================== PARALLAX EFFECT ====================
document.addEventListener('mousemove', (e) => {
    const glowEffect = document.querySelector('.glow-effect');
    if (glowEffect && window.innerWidth > 1024) {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        
        const moveX = (x - 0.5) * 100;
        const moveY = (y - 0.5) * 100;
        
        glowEffect.style.transform = `translate(calc(-50% + ${moveX}px), calc(-50% + ${moveY}px))`;
    }
});

// ==================== TYPING EFFECT ====================
const typingElement = document.querySelector('.title-line.highlight-line');
if (typingElement) {
    const originalText = typingElement.textContent;
    typingElement.textContent = '';
    let i = 0;
    
    setTimeout(() => {
        const typeWriter = () => {
            if (i < originalText.length) {
                typingElement.textContent += originalText.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        };
        typeWriter();
    }, 500);
}

// ==================== TECH CARDS FILTER ====================
const techCards = document.querySelectorAll('.tech-card');
let activeCategory = 'all';

// ==================== SKILLS CAROUSEL ====================
const carouselTrack = document.querySelector('.tech-carousel-track');
const carouselCards = document.querySelectorAll('.tech-card');
const prevBtn = document.querySelector('.carousel-btn-prev');
const nextBtn = document.querySelector('.carousel-btn-next');
const dotsContainer = document.querySelector('.carousel-dots');

let currentIndex = 0;
let cardsToShow = 3; // Por defecto mostrar 3 cards
let totalCards = carouselCards.length;
let maxIndex = Math.max(0, totalCards - cardsToShow);

// Ajustar cantidad de cards según el ancho de pantalla
function updateCardsToShow() {
    if (window.innerWidth < 768) {
        cardsToShow = 1;
    } else if (window.innerWidth < 1024) {
        cardsToShow = 2;
    } else {
        cardsToShow = 3;
    }
    maxIndex = Math.max(0, totalCards - cardsToShow);
    currentIndex = Math.min(currentIndex, maxIndex);
    updateCarousel();
}

// Crear dots
function createDots() {
    if (!dotsContainer) return;
    dotsContainer.innerHTML = '';
    const dotsCount = maxIndex + 1;
    
    for (let i = 0; i <= maxIndex; i++) {
        const dot = document.createElement('div');
        dot.classList.add('carousel-dot');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
    }
}

// Actualizar posición del carrusel
function updateCarousel() {
    if (!carouselTrack) return;
    
    const cardWidth = carouselCards[0].offsetWidth;
    const gap = 25;
    const offset = -(currentIndex * (cardWidth + gap));
    
    carouselTrack.style.transform = `translateX(${offset}px)`;
    
    // Actualizar dots
    const dots = document.querySelectorAll('.carousel-dot');
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentIndex);
    });
}

// Ir a un slide específico
function goToSlide(index) {
    currentIndex = Math.max(0, Math.min(index, maxIndex));
    updateCarousel();
}

// Botón anterior
if (prevBtn) {
    prevBtn.addEventListener('click', () => {
        if (currentIndex > 0) {
            currentIndex--;
            updateCarousel();
        }
    });
}

// Botón siguiente
if (nextBtn) {
    nextBtn.addEventListener('click', () => {
        if (currentIndex < maxIndex) {
            currentIndex++;
            updateCarousel();
        }
    });
}

// Auto-play del carrusel (opcional)
let autoplayInterval;
function startAutoplay() {
    autoplayInterval = setInterval(() => {
        if (currentIndex < maxIndex) {
            currentIndex++;
        } else {
            currentIndex = 0;
        }
        updateCarousel();
    }, 4000);
}

function stopAutoplay() {
    clearInterval(autoplayInterval);
}

// Iniciar autoplay cuando la sección esté visible
const skillsSection = document.querySelector('.skills-section');
if (skillsSection) {
    const carouselObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                startAutoplay();
            } else {
                stopAutoplay();
            }
        });
    }, { threshold: 0.3 });
    
    carouselObserver.observe(skillsSection);
}

// Detener autoplay al interactuar
if (carouselTrack) {
    carouselTrack.addEventListener('mouseenter', stopAutoplay);
    carouselTrack.addEventListener('mouseleave', () => {
        const rect = skillsSection.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            startAutoplay();
        }
    });
}

// Soporte para gestos táctiles en móvil
let touchStartX = 0;
let touchEndX = 0;

if (carouselTrack) {
    carouselTrack.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        stopAutoplay();
    });
    
    carouselTrack.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });
}

function handleSwipe() {
    if (touchEndX < touchStartX - 50) {
        // Swipe left
        if (currentIndex < maxIndex) {
            currentIndex++;
            updateCarousel();
        }
    }
    if (touchEndX > touchStartX + 50) {
        // Swipe right
        if (currentIndex > 0) {
            currentIndex--;
            updateCarousel();
        }
    }
}

// Inicializar carrusel
window.addEventListener('load', () => {
    updateCardsToShow();
    createDots();
    updateCarousel();
});

window.addEventListener('resize', () => {
    updateCardsToShow();
    createDots();
});

techCards.forEach(card => {
    card.addEventListener('click', () => {
        const category = card.getAttribute('data-category');
        
        // Resaltar la tarjeta clickeada
        techCards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        
        // Aquí puedes agregar lógica de filtrado si quisieras
        console.log(`Categoría seleccionada: ${category}`);
    });
});

// ==================== FORM VALIDATION ====================
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // Validación básica
        if (!data.name || !data.email || !data.message) {
            showNotification('Por favor completa todos los campos requeridos', 'error');
            return;
        }
        
        // Validar email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            showNotification('Por favor ingresa un email válido', 'error');
            return;
        }
        
        // Simular envío (aquí conectarías con tu backend)
        showNotification('¡Mensaje enviado con éxito! Te responderé pronto.', 'success');
        contactForm.reset();
        
        // Aquí podrías hacer una petición real a tu backend
        // const response = await fetch('/api/contact', {
        //     method: 'POST',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify(data)
        // });
    });
}

// ==================== NOTIFICATION SYSTEM ====================
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? 'var(--accent-green)' : '#ff5f57'};
        color: var(--bg-primary);
        padding: 15px 25px;
        border-radius: 10px;
        display: flex;
        align-items: center;
        gap: 10px;
        font-weight: 600;
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Agregar animaciones de notificaciones
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ==================== BUTTON ACTIONS ====================
const btnPrimary = document.querySelectorAll('.btn-primary');
const btnSecondary = document.querySelectorAll('.btn-secondary');

btnPrimary.forEach(btn => {
    btn.addEventListener('click', () => {
        if (btn.textContent.includes('Ver Proyectos')) {
            document.querySelector('#projects').scrollIntoView({ behavior: 'smooth' });
        } else if (btn.textContent.includes('Enviar Mensaje')) {
            // El formulario ya maneja esto
        }
    });
});

btnSecondary.forEach(btn => {
    btn.addEventListener('click', () => {
        if (btn.textContent.includes('Descargar CV')) {
            showNotification('CV descargado correctamente', 'success');
            // Aquí agregarías el link real al CV
            // window.open('ruta/a/tu/cv.pdf', '_blank');
        }
    });
});

// ==================== PROJECT BUTTONS ====================
const viewProjectButtons = document.querySelectorAll('.btn-view-project');
viewProjectButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        showNotification('Próximamente: Vista detallada del proyecto', 'info');
    });
});

// ==================== TOGGLE PROJECTS ====================
const btnToggleProjects = document.querySelector('.btn-toggle-projects');
const hiddenProjects = document.querySelectorAll('.hidden-project');
let projectsExpanded = false;

if (btnToggleProjects) {
    btnToggleProjects.addEventListener('click', () => {
        projectsExpanded = !projectsExpanded;
        
        hiddenProjects.forEach((project, index) => {
            setTimeout(() => {
                if (projectsExpanded) {
                    project.classList.add('show');
                } else {
                    project.classList.remove('show');
                }
            }, index * 100);
        });
        
        if (projectsExpanded) {
            btnToggleProjects.classList.add('active');
            btnToggleProjects.querySelector('.toggle-text').textContent = 'Ver Menos Proyectos';
        } else {
            btnToggleProjects.classList.remove('active');
            btnToggleProjects.querySelector('.toggle-text').textContent = 'Ver Más Proyectos';
            
            // Scroll suave a la sección de proyectos
            setTimeout(() => {
                document.querySelector('#projects').scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            }, 300);
        }
    });
}

// ==================== SKILLS ANIMATION ON SCROLL ====================
const skillBars = document.querySelectorAll('.level-bar');
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const bar = entry.target;
            const level = bar.style.getPropertyValue('--level');
            bar.style.animation = 'fillLevel 1.5s ease-out forwards';
        }
    });
}, { threshold: 0.5 });

skillBars.forEach(bar => skillObserver.observe(bar));

// ==================== ACTIVE NAV LINK ====================
const sections = document.querySelectorAll('section[id]');
const navLinksAll = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinksAll.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});

// ==================== LOADING ANIMATION ====================
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s';
        document.body.style.opacity = '1';
    }, 100);
});

// ==================== CURSOR GLOW EFFECT ====================
let cursorGlow = null;

if (window.innerWidth > 1024) {
    cursorGlow = document.createElement('div');
    cursorGlow.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        border: 2px solid var(--accent-green);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        transition: transform 0.1s;
        box-shadow: 0 0 20px var(--glow-green);
    `;
    document.body.appendChild(cursorGlow);
    
    document.addEventListener('mousemove', (e) => {
        cursorGlow.style.left = e.clientX + 'px';
        cursorGlow.style.top = e.clientY + 'px';
    });
    
    // Efecto hover en elementos interactivos
    const interactiveElements = document.querySelectorAll('a, button, .tech-card, .project-card');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorGlow.style.transform = 'scale(2)';
        });
        el.addEventListener('mouseleave', () => {
            cursorGlow.style.transform = 'scale(1)';
        });
    });
}

// ==================== EASTER EGG - KONAMI CODE ====================
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        activateEasterEgg();
    }
});

function activateEasterEgg() {
    showNotification('🎉 ¡Has descubierto el código secreto! 🚀', 'success');
    document.body.style.animation = 'rainbow 2s linear';
    
    setTimeout(() => {
        document.body.style.animation = '';
    }, 2000);
}

// ==================== CONSOLE MESSAGE ====================
console.log('%c¡Hola Developer! 👋', 'color: #00ff88; font-size: 20px; font-weight: bold;');
console.log('%cPortfolio de Jeronimo Parra', 'color: #00ff88; font-size: 14px;');
console.log('%c💚 Full Stack Developer', 'color: #ffffff; font-size: 12px;');
console.log('%c🚀 Especializado en C# .NET, Vue, React, TypeScript y Python', 'color: #a0a0a0; font-size: 11px;');
console.log('%c\n¿Buscando algo interesante? Intenta el código Konami 😉', 'color: #00ff88; font-size: 10px; font-style: italic;');

// ==================== PERFORMANCE OPTIMIZATION ====================
// Lazy loading para imágenes cuando las agregues
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ==================== ANALYTICS (Opcional) ====================
// Aquí puedes agregar Google Analytics o cualquier otra herramienta de análisis
// Ejemplo:
// gtag('config', 'TU-ID-DE-ANALYTICS');
