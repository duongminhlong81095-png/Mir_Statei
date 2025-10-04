// DOM Elements
const navLinks = document.querySelectorAll('.nav-links a');
const serviceCards = document.querySelectorAll('.service-card');
const serviceBtns = document.querySelectorAll('.service-btn');
const ctaButton = document.querySelector('.cta-button');
const contactForm = document.querySelector('.contact-form form');
const faqItems = document.querySelectorAll('.faq-item');
const faqQuestions = document.querySelectorAll('.faq-question');
const reviewsFeed = document.getElementById('reviews-feed');
const counters = document.querySelectorAll('.counter');

// Data for live reviews system
const reviewTemplates = [
    "Спасибо за качественную работу!",
    "Отличный результат, рекомендую!",
    "Быстро и профессионально!",
    "Превзошли все ожидания!",
    "Работа выполнена безупречно!",
    "Благодарю за помощь с диссертацией!",
    "Курсовая получилась отличная!",
    "Статья прошла проверку с первого раза!",
    "Очень доволен сотрудничеством!",
    "Рекомендую всем своим знакомым!",
    "Сделали работу идеально!",
    "Быстро отвечают и качественно работают!",
    "Диплом сдал на отлично!",
    "Научная статья опубликована успешно!",
    "Профессиональный подход к делу!",
    "Удаленная работа - очень удобно!",
    "Все требования выполнены точно!",
    "Высокое качество и в срок!",
    "Отзывчивые и компетентные авторы!",
    "Помогли с защитой диплома онлайн!"
];

const clientNames = [
    "Анна", "Михаил", "Елена", "Дмитрий", "Ольга", "Артем", 
    "Мария", "Александр", "Татьяна", "Сергей", "Юлия", "Владимир",
    "Наталья", "Игорь", "Светлана", "Андрей", "Екатерина", "Павел",
    "Виктория", "Алексей", "Ирина", "Николай", "Валентина", "Денис",
    "Оксана", "Максим", "Людмила", "Роман", "Галина", "Кирилл"
];

const timeOptions = [
    "15 минут назад", "30 минут назад", "1 час назад", "2 часа назад", 
    "3 часа назад", "4 часа назад", "5 часов назад", "вчера", "2 дня назад"
];

// Avatar colors for reviews
const avatarColors = [
    '#1FB8CD', '#FFC185', '#B4413C', '#5D878F', '#DB4545', 
    '#D2BA4C', '#964325', '#944454', '#13343B', '#32A852'
];

// Live Reviews System
let reviewsData = [];
let currentReviewIndex = 0;

function getRandomElement(array) {
    return array[Math.floor(Math.random() * array.length)];
}

function generateInitialReviews() {
    // Generate 20 initial reviews
    for (let i = 0; i < 20; i++) {
        reviewsData.push(createReviewData());
    }
    displayReviews();
}

function createReviewData() {
    const name = getRandomElement(clientNames);
    const text = getRandomElement(reviewTemplates);
    const time = getRandomElement(timeOptions);
    const color = getRandomElement(avatarColors);
    const initials = name.charAt(0);
    
    return { name, text, time, color, initials };
}

function displayReviews() {
    reviewsFeed.innerHTML = '';
    
    // Display all reviews with duplicates for seamless scrolling
    const allReviews = [...reviewsData, ...reviewsData];
    
    allReviews.forEach((review, index) => {
        const reviewElement = createReviewElement(review);
        reviewElement.style.animationDelay = `${index * 0.1}s`;
        reviewsFeed.appendChild(reviewElement);
    });
}

function createReviewElement(review) {
    const reviewItem = document.createElement('div');
    reviewItem.className = 'review-item';
    
    reviewItem.innerHTML = `
        <div class="review-avatar" style="background: ${review.color}">
            ${review.initials}
        </div>
        <div class="review-content">
            <div class="review-text">${review.text}</div>
            <div class="review-meta">
                <span class="review-author">${review.name}</span>
                <span class="review-time">${review.time}</span>
            </div>
        </div>
    `;
    
    return reviewItem;
}

function addNewReview() {
    const newReview = createReviewData();
    
    // Add to the beginning of the array
    reviewsData.unshift(newReview);
    
    // Keep only last 20 reviews to prevent memory issues
    if (reviewsData.length > 20) {
        reviewsData.pop();
    }
    
    // Create new review element
    const newReviewElement = createReviewElement(newReview);
    newReviewElement.style.opacity = '0';
    newReviewElement.style.transform = 'translateX(-30px)';
    
    // Insert at the beginning
    reviewsFeed.insertBefore(newReviewElement, reviewsFeed.firstChild);
    
    // Animate in
    setTimeout(() => {
        newReviewElement.style.transition = 'all 0.5s ease-out';
        newReviewElement.style.opacity = '1';
        newReviewElement.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove excess elements from DOM
    const reviewItems = reviewsFeed.querySelectorAll('.review-item');
    if (reviewItems.length > 40) {
        reviewItems[reviewItems.length - 1].remove();
    }
    
    // Show notification for new review
    showReviewNotification(newReview);
}

function showReviewNotification(review) {
    const notification = document.createElement('div');
    notification.className = 'review-notification';
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: linear-gradient(45deg, var(--color-success), var(--color-teal-300));
        color: white;
        padding: 1rem;
        border-radius: var(--radius-lg);
        box-shadow: 0 8px 25px rgba(var(--color-success-rgb), 0.3);
        z-index: 1001;
        transform: translateX(400px);
        transition: transform var(--duration-normal) var(--ease-standard);
        max-width: 300px;
        font-size: var(--font-size-sm);
        border-left: 4px solid var(--color-primary);
    `;
    
    notification.innerHTML = `
        <div style="font-weight: var(--font-weight-semibold); margin-bottom: 0.5rem;">
            Новый отзыв от ${review.name}
        </div>
        <div style="opacity: 0.9;">${review.text}</div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 4000);
}

// Initialize reviews system
function initializeReviewsSystem() {
    generateInitialReviews();
    
    // Add new review every 12-18 seconds
    setInterval(addNewReview, 12000 + Math.random() * 6000);
}

// Smooth scrolling for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            // Update URL for SEO without triggering page reload
            history.pushState(null, null, targetId);
        }
    });
});

// FAQ functionality
faqQuestions.forEach((question) => {
    question.addEventListener('click', () => {
        const faqItem = question.parentElement;
        const isActive = faqItem.classList.contains('active');
        
        // Close all FAQ items
        faqItems.forEach(item => {
            item.classList.remove('active');
        });
        
        // Open clicked item if it wasn't active
        if (!isActive) {
            faqItem.classList.add('active');
        }
    });
});

// Enhanced service card interactions
serviceCards.forEach((card, index) => {
    // Add parallax effect on mouse move
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
    
    // Intersection Observer for animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = `fadeInUp 0.8s ease-out ${index * 0.1}s both`;
            }
        });
    }, { threshold: 0.1 });
    
    observer.observe(card);
});

// Service button interactions
serviceBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const serviceCard = btn.closest('.service-card');
        const serviceName = serviceCard.querySelector('h3').textContent;
        const servicePrice = serviceCard.querySelector('.price').textContent;
        
        // Show order modal
        showOrderModal(serviceName, servicePrice);
        
        // Track interaction for SEO analytics
        if (typeof gtag !== 'undefined') {
            gtag('event', 'click', {
                event_category: 'Service',
                event_label: serviceName,
                value: 1
            });
        }
    });
});

// CTA button interaction
if (ctaButton) {
    ctaButton.addEventListener('click', () => {
        const contactSection = document.querySelector('#contact');
        if (contactSection) {
            contactSection.scrollIntoView({
                behavior: 'smooth'
            });
            
            // Focus on first form field for accessibility
            setTimeout(() => {
                const firstInput = contactSection.querySelector('input');
                if (firstInput) {
                    firstInput.focus();
                }
            }, 500);
        }
    });
}

// Enhanced Order Modal
function showOrderModal(serviceName, price) {
    // Create modal overlay
    const modalOverlay = document.createElement('div');
    modalOverlay.className = 'modal-overlay';
    modalOverlay.setAttribute('role', 'dialog');
    modalOverlay.setAttribute('aria-modal', 'true');
    modalOverlay.setAttribute('aria-labelledby', 'modal-title');
    
    // Create modal content
    const modalContent = document.createElement('div');
    modalContent.className = 'modal-content';
    
    modalContent.innerHTML = `
        <h3 id="modal-title" style="color: var(--color-text); margin-bottom: 1rem; font-size: 1.5rem; background: linear-gradient(45deg, var(--color-primary), var(--color-teal-300)); background-clip: text; -webkit-background-clip: text; -webkit-text-fill-color: transparent;">Заказать ${serviceName}</h3>
        <p style="color: var(--color-text-secondary); margin-bottom: 0.5rem; font-weight: 600; font-size: 1.2rem;">${price}</p>
        <p style="color: var(--color-text-secondary); margin-bottom: 2rem;">Для оформления заказа свяжитесь с нами по email или заполните форму на сайте. Мы работаем удаленно по всей России.</p>
        <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
            <button class="btn btn--primary modal-contact-btn pulse glow" data-action="scroll-to-form">
                Заполнить форму
            </button>
            <button class="btn btn--secondary modal-contact-btn glow" data-action="email">
                Написать на email
            </button>
            <button class="btn btn--outline modal-close-btn">
                Закрыть
            </button>
        </div>
    `;
    
    modalOverlay.appendChild(modalContent);
    document.body.appendChild(modalOverlay);
    
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
    
    // Show modal with animation
    setTimeout(() => {
        modalOverlay.classList.add('show');
    }, 10);
    
    // Modal interactions
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });
    
    modalContent.querySelector('.modal-close-btn').addEventListener('click', closeModal);
    
    modalContent.querySelector('[data-action="scroll-to-form"]').addEventListener('click', () => {
        closeModal();
        setTimeout(() => {
            const contactSection = document.querySelector('#contact');
            if (contactSection) {
                contactSection.scrollIntoView({
                    behavior: 'smooth'
                });
                // Pre-fill the service type in the form
                const serviceSelect = document.querySelector('#service');
                if (serviceSelect) {
                    const serviceCard = document.querySelector(`[data-service]`);
                    const serviceType = serviceCard?.dataset.service;
                    if (serviceType) {
                        serviceSelect.value = serviceType;
                    }
                }
                // Focus on name field
                setTimeout(() => {
                    const nameInput = document.querySelector('#name');
                    if (nameInput) {
                        nameInput.focus();
                    }
                }, 500);
            }
        }, 300);
    });
    
    modalContent.querySelector('[data-action="email"]').addEventListener('click', () => {
        const subject = encodeURIComponent(`Заказ: ${serviceName}`);
        const body = encodeURIComponent(`Здравствуйте!\n\nХочу заказать ${serviceName} (${price}).\n\nПожалуйста, свяжитесь со мной для обсуждения деталей.\n\nС уважением,`);
        window.open(`mailto:ne.seow@yandex.ru?subject=${subject}&body=${body}`, '_self');
        closeModal();
    });
    
    // Close modal on Escape key
    function handleEscape(e) {
        if (e.key === 'Escape') {
            closeModal();
        }
    }
    
    document.addEventListener('keydown', handleEscape);
    
    function closeModal() {
        modalOverlay.classList.remove('show');
        document.body.style.overflow = '';
        document.removeEventListener('keydown', handleEscape);
        
        setTimeout(() => {
            if (document.body.contains(modalOverlay)) {
                document.body.removeChild(modalOverlay);
            }
        }, 300);
    }
    
    // Focus trap for accessibility
    const focusableElements = modalContent.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    const firstFocusable = focusableElements[0];
    const lastFocusable = focusableElements[focusableElements.length - 1];
    
    firstFocusable.focus();
    
    modalContent.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            if (e.shiftKey) {
                if (document.activeElement === firstFocusable) {
                    lastFocusable.focus();
                    e.preventDefault();
                }
            } else {
                if (document.activeElement === lastFocusable) {
                    firstFocusable.focus();
                    e.preventDefault();
                }
            }
        }
    });
}

// Contact form handling
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = {
            name: contactForm.querySelector('#name').value,
            email: contactForm.querySelector('#email').value,
            service: contactForm.querySelector('#service').value,
            description: contactForm.querySelector('#description').value
        };
        
        // Validate form
        if (!formData.name || !formData.email || !formData.service || !formData.description) {
            showNotification('Пожалуйста, заполните все поля формы', 'error');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            showNotification('Пожалуйста, введите корректный email адрес', 'error');
            return;
        }
        
        // Create mailto link
        const serviceText = contactForm.querySelector('#service option:checked').textContent;
        const subject = encodeURIComponent(`Заказ: ${serviceText}`);
        const body = encodeURIComponent(
            `Заявка на выполнение научной работы:\n\n` +
            `Имя: ${formData.name}\n` +
            `Email: ${formData.email}\n` +
            `Услуга: ${serviceText}\n` +
            `Описание:\n${formData.description}\n\n` +
            `Дата заявки: ${new Date().toLocaleDateString('ru-RU')}\n\n` +
            `Отправлено с сайта mir-statei.ru`
        );
        
        // Open email client
        window.open(`mailto:ne.seow@yandex.ru?subject=${subject}&body=${body}`, '_self');
        
        // Show success message
        showNotification('Заявка сформирована! Откроется почтовый клиент для отправки.', 'success');
        
        // Reset form
        contactForm.reset();
        
        // Track conversion for SEO
        if (typeof gtag !== 'undefined') {
            gtag('event', 'form_submit', {
                event_category: 'Contact',
                event_label: 'Order Form',
                value: 1
            });
        }
    });
}

// Enhanced notification system
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.setAttribute('role', 'alert');
    notification.setAttribute('aria-live', 'polite');
    
    const bgColor = type === 'success' 
        ? 'linear-gradient(45deg, var(--color-success), var(--color-teal-300))' 
        : 'linear-gradient(45deg, var(--color-error), var(--color-red-400))';
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${bgColor};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: var(--radius-lg);
        box-shadow: 0 8px 25px rgba(0,0,0,0.2);
        z-index: 1001;
        transform: translateX(400px);
        transition: transform var(--duration-normal) var(--ease-standard);
        max-width: 350px;
        font-weight: var(--font-weight-medium);
        border-left: 4px solid white;
    `;
    
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 5000);
}

// Animated counters for statistics
function animateCounters() {
    counters.forEach(counter => {
        const target = parseInt(counter.dataset.target);
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        counter.classList.add('animate');
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                counter.textContent = target;
                clearInterval(timer);
            } else {
                counter.textContent = Math.floor(current);
            }
        }, 16);
    });
}

// Scroll animations and effects
function handleScroll() {
    const scrolled = window.pageYOffset;
    const sections = document.querySelectorAll('section');
    
    // Update floating elements position with parallax
    const floatingElements = document.querySelectorAll('.floating-circle, .floating-square, .floating-triangle, .floating-diploma, .floating-book');
    floatingElements.forEach((element, index) => {
        const speed = 0.2 + (index * 0.05);
        const yPos = -(scrolled * speed);
        element.style.transform = `translateY(${yPos}px)`;
    });
    
    // Add scroll-based animations to sections
    sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
        
        if (isVisible && !section.classList.contains('animated')) {
            section.classList.add('animated');
            
            // Animate child elements
            const children = section.querySelectorAll('.advantage-item, .process-step, .stat-item, .contact-item');
            children.forEach((child, index) => {
                setTimeout(() => {
                    child.style.animation = `fadeInUp 0.8s ease-out both`;
                }, index * 100);
            });
            
            // Animate counters when stats section is visible
            if (section.classList.contains('about')) {
                setTimeout(animateCounters, 500);
            }
        }
    });
}

// Intersection Observer for better performance
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const mainObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const element = entry.target;
            
            if (element.classList.contains('section-title')) {
                element.style.animation = 'fadeInUp 1s ease-out both';
            }
            
            if (element.classList.contains('hero-title')) {
                element.style.animation = 'fadeInUp 1.2s ease-out both';
            }
            
            if (element.classList.contains('hero-subtitle')) {
                element.style.animation = 'fadeInUp 1s ease-out 0.3s both';
            }
            
            if (element.classList.contains('cta-button')) {
                element.style.animation = 'fadeInUp 1s ease-out 0.6s both';
            }
        }
    });
}, observerOptions);

// Observe elements for animations
document.querySelectorAll('.section-title, .hero-title, .hero-subtitle, .cta-button').forEach(el => {
    mainObserver.observe(el);
});

// Enhanced page interactions
function addAdvancedInteractions() {
    // Add ripple effect to buttons
    const buttons = document.querySelectorAll('.btn, .service-btn, .cta-button');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    // Add CSS for ripple animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(2);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    // Initialize reviews system
    initializeReviewsSystem();
    
    // Add entrance animations to nav items
    const navItems = document.querySelectorAll('.nav-links a');
    navItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(-10px)';
        setTimeout(() => {
            item.style.transition = 'all 0.6s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, index * 100 + 300);
    });
    
    // Add loading class to body for CSS animations
    document.body.classList.add('loaded');
    
    // Initialize scroll handler
    handleScroll();
    
    // Add advanced interactions
    addAdvancedInteractions();
    
    // SEO: Add structured data tracking
    if (typeof gtag !== 'undefined') {
        gtag('event', 'page_view', {
            page_title: document.title,
            page_location: window.location.href
        });
    }
    
    // Add dynamic title animation
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        heroTitle.style.opacity = '0';
        heroTitle.style.transform = 'translateY(50px)';
        
        setTimeout(() => {
            heroTitle.style.transition = 'all 1.2s cubic-bezier(0.16, 1, 0.3, 1)';
            heroTitle.style.opacity = '1';
            heroTitle.style.transform = 'translateY(0)';
        }, 500);
    }
});

// Throttled scroll event listener
let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking) {
        requestAnimationFrame(() => {
            handleScroll();
            ticking = false;
        });
        ticking = true;
    }
});

// Handle browser back/forward navigation
window.addEventListener('popstate', (e) => {
    const hash = window.location.hash;
    if (hash) {
        const target = document.querySelector(hash);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    }
});

// Performance optimizations
function preloadResources() {
    const criticalImages = [];
    
    criticalImages.forEach(src => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'image';
        link.href = src;
        document.head.appendChild(link);
    });
}

// Optimize images loading
function optimizeImages() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        img.loading = 'lazy';
        img.addEventListener('error', () => {
            img.style.display = 'none';
        });
    });
}

// Performance monitoring for Core Web Vitals
function monitorPerformance() {
    if ('PerformanceObserver' in window) {
        // Monitor Largest Contentful Paint
        try {
            new PerformanceObserver((list) => {
                for (const entry of list.getEntries()) {
                    console.log('LCP:', entry.startTime);
                }
            }).observe({ entryTypes: ['largest-contentful-paint'] });
        } catch (e) {
            console.log('LCP monitoring not available');
        }
        
        // Monitor First Input Delay
        try {
            new PerformanceObserver((list) => {
                for (const entry of list.getEntries()) {
                    console.log('FID:', entry.processingStart - entry.startTime);
                }
            }).observe({ entryTypes: ['first-input'] });
        } catch (e) {
            console.log('FID monitoring not available');
        }
    }
}

// Keyboard shortcuts for better UX
document.addEventListener('keydown', (e) => {
    // Alt + C = Contact
    if (e.altKey && e.key === 'c') {
        e.preventDefault();
        document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
    }
    
    // Alt + S = Services
    if (e.altKey && e.key === 's') {
        e.preventDefault();
        document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
    }
    
    // Alt + R = Reviews
    if (e.altKey && e.key === 'r') {
        e.preventDefault();
        document.querySelector('#reviews')?.scrollIntoView({ behavior: 'smooth' });
    }
});

// Add focus management
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-navigation');
});

// Initialize all optimizations
document.addEventListener('DOMContentLoaded', () => {
    preloadResources();
    optimizeImages();
    monitorPerformance();
    
    // Add service worker registration for PWA capabilities
    if ('serviceWorker' in navigator) {
        // This would register a service worker if available
        console.log('Service Worker support detected');
    }
});

// Add smooth reveal animations for elements coming into view
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

// Observe all animatable elements
document.addEventListener('DOMContentLoaded', () => {
    const elementsToReveal = document.querySelectorAll(
        '.advantage-item, .process-step, .faq-item, .contact-item, .footer-section'
    );
    
    elementsToReveal.forEach(el => {
        revealObserver.observe(el);
    });
});

// Add reveal animation styles
const revealStyle = document.createElement('style');
revealStyle.textContent = `
    .advantage-item, .process-step, .faq-item, .contact-item, .footer-section {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
    }
    
    .advantage-item.revealed, .process-step.revealed, .faq-item.revealed, .contact-item.revealed, .footer-section.revealed {
        opacity: 1;
        transform: translateY(0);
    }
    
    body.keyboard-navigation *:focus {
        outline: 3px solid var(--color-primary);
        outline-offset: 2px;
    }
`;
document.head.appendChild(revealStyle);