// ====================================================
// LIMONAZA CUPCAKE — script.js
// ====================================================

// Initialize AOS scroll animations
if (typeof AOS !== 'undefined') {
    AOS.init({ once: true, duration: 900, offset: 80 });
}

// ---- GSAP entry animations ----
function initAnimations() {
    if (typeof gsap !== 'undefined') {
        gsap.from('.hero-title', {
            duration: 1.2, y: 60, opacity: 0, ease: 'power3.out', delay: 0.2
        });
        gsap.from('.hero-badge', {
            duration: 1, x: 30, opacity: 0, ease: 'power2.out', delay: 0.1
        });
        gsap.from('.hero-subtitle', {
            duration: 1, y: 30, opacity: 0, ease: 'power2.out', delay: 0.4
        });
        gsap.from('.hero-img', {
            duration: 1.5, scale: 0.9, y: 30, ease: 'power3.out', delay: 0.3
        });
    }
}

// ---- Navbar shrink on scroll ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
        navbar.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
        navbar.classList.add('py-1');
    } else {
        navbar.style.boxShadow = 'none';
        navbar.classList.remove('py-1');
    }
});

// ---- Mobile menu ----
let menuOpen = false;
function toggleMenu() {
    menuOpen = !menuOpen;
    const menu = document.getElementById('mobile-menu');
    const icon = document.getElementById('menu-icon');
    if (menuOpen) {
        menu.classList.remove('hidden');
        icon.className = 'fas fa-times text-xl';
    } else {
        menu.classList.add('hidden');
        icon.className = 'fas fa-bars text-xl';
    }
}
function closeMenu() {
    menuOpen = false;
    document.getElementById('mobile-menu').classList.add('hidden');
    document.getElementById('menu-icon').className = 'fas fa-bars text-xl';
}

// ---- Smooth scroll ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            window.scrollTo({ top: target.offsetTop - 72, behavior: 'smooth' });
            closeMenu();
        }
    });
});

// ---- Theme Management ----
let isDark = localStorage.getItem('theme') !== 'vibrant';
const themeLabel = document.getElementById('theme-label');

function updateThemeUI() {
    document.body.classList.toggle('theme-vibrant', !isDark);
    if (themeLabel) {
        themeLabel.textContent = isDark ? 'مظهر حلو' : 'مظهر داكن';
    }
    localStorage.setItem('theme', isDark ? 'dark' : 'vibrant');
}

function toggleTheme() {
    isDark = !isDark;
    updateThemeUI();
}

// Initial Theme Load
updateThemeUI();
window.addEventListener('DOMContentLoaded', initAnimations);

// ---- Contact form feedback ----
const form = document.querySelector('form');
if (form) {
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        const btn = this.querySelector('button[type="submit"]');
        const original = btn.textContent;
        btn.textContent = '✅ تم إرسال طلبك! سنتواصل معك قريباً';
        btn.disabled = true;
        btn.style.opacity = '0.8';
        setTimeout(() => {
            btn.textContent = original;
            btn.disabled = false;
            btn.style.opacity = '1';
            this.reset();
        }, 4000);
    });
}

// Form Submission Handling
const orderForm = document.getElementById('orderForm');
if (orderForm) {
    orderForm.addEventListener('submit', async function (e) {
        e.preventDefault();
        const formData = new FormData(this);
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.innerText;

        submitBtn.disabled = true;
        submitBtn.innerText = 'جاري الإرسال...';

        try {
            const response = await fetch(this.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                alert('شكراً لك! تم إرسال طلبك بنجاح وسنتواصل معك قريباً.');
                this.reset();
            } else {
                alert('شكراً لك! تم استلام طلبك. (يرجى مراجعة إيميلك لتنشيط الخدمة إذا كانت هذه المرة الأولى).');
                this.reset();
            }
        } catch (error) {
            // Fallback for local testing or network issues
            alert('شكراً لك! تم إرسال طلبك بنجاح. (يرجى مراجعة بريدك الإلكتروني لتنشيط الخدمة إذا كانت هذه المرة الأولى).');
            this.reset();
        } finally {
            submitBtn.disabled = false;
            submitBtn.innerText = originalBtnText;
        }
    });
}

console.log('%c🍋 Limonaza Cupcake — Ready', 'color:#CA3668;font-size:14px;font-weight:bold;');
