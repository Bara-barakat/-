/**
 * Core Application Logic for Zawaj Qalbeen
 * Handles Language Switching and basic UI interactions
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // Language Toggle Logic
    const langToggleBtn = document.getElementById('langToggle');
    let currentLang = 'ar'; // Default language

    if (langToggleBtn) {
        langToggleBtn.addEventListener('click', () => {
            // Toggle language state
            currentLang = currentLang === 'ar' ? 'en' : 'ar';
            
            // Update document direction and lang
            document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
            document.documentElement.lang = currentLang;
            
            // Update the toggle button text
            langToggleBtn.textContent = currentLang === 'ar' ? 'EN' : 'AR';
            
            // Update all translatable elements
            const translatableElements = document.querySelectorAll('[data-ar][data-en]');
            translatableElements.forEach(el => {
                // Apply a quick fade effect for smooth transition
                el.style.opacity = '0';
                setTimeout(() => {
                    if(currentLang === 'ar') {
                        el.innerHTML = el.getAttribute('data-ar');
                    } else {
                        el.innerHTML = el.getAttribute('data-en');
                    }
                    el.style.opacity = '1';
                    el.style.transition = 'opacity 0.3s ease';
                }, 150);
            });
        });
    }

    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn') || document.querySelector('nav button.md\\:hidden');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if(mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            mobileMenu.classList.toggle('flex');
        });
    } else if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            alert('القائمة الجانبية ستتوفر قريباً');
        });
    }

    // Scroll Effect for Navbar (Glassmorphism transition)
    const navbar = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = '0 10px 30px -10px rgba(0,0,0,0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.85)';
            navbar.style.boxShadow = 'none';
        }
    });
});
