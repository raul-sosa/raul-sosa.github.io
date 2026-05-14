/**
 * Raul's Portfolio Core Logic
 * @version 1.1.0
 * @author Raul
 */

const Portfolio = (() => {
    'use strict';

    /**
     * Initialize smooth scroll for all anchor links
     */
    const initSmoothScroll = () => {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                e.preventDefault();
                const target = document.querySelector(targetId);
                if (target) {
                    window.scrollTo({
                        top: target.offsetTop - 50,
                        behavior: 'smooth'
                    });
                }
            });
        });
    };
    // --- Translations Dictionary ---
    const translations = {
        es: {
            bio: "Desarrollador enfocado en crear experiencias digitales premium y software escalable.",
            nav_inicio: "Inicio",
            nav_proyectos: "Proyectos",
            nav_devlog: "Devlog",
            nav_legal: "Legal (Priv/Terminos)",
            hero_text: "> Hola, me llamo Raúl y soy ingeniero de software.",
            hero_subtext: "> Me especializo en crear interfaces elegantes, sistemas robustos y videojuegos (Godot).",
            projects_title: "Proyectos Destacados",
            proj1_desc: "Juego con mecánicas de curación, sistema de puntajes y shaders estéticos personalizados.",
            proj2_desc: "Aplicación Android con alarmas personalizadas a pantalla completa y gestión de audio.",
            proj3_desc: "Aplicación estilo pixel art conectada a PokeApi con controles D-Pad interactivos.",
            btn_more: "Ver Más",
            devlog_title: "Diario de Desarrollo",
            dev1_desc: "Cómo empecé a desarrollar mi primer juego en Godot y los retos técnicos.",
            dev2_desc: "Mejorando el rendimiento visual sin sacrificar la estética en Godot.",
            btn_video: "Ver Video",
            nav_terms: "Términos y Condiciones"
        },
        en: {
            bio: "Developer focused on creating premium digital experiences and scalable software.",
            nav_inicio: "Home",
            nav_proyectos: "Projects",
            nav_devlog: "Devlog",
            nav_legal: "Legal (Privacy/Terms)",
            hero_text: "> Hi, my name is Raúl and I am a software engineer.",
            hero_subtext: "> I specialize in creating elegant interfaces, robust systems, and video games (Godot).",
            projects_title: "Featured Projects",
            proj1_desc: "Game with healing mechanics, scoring system, and custom aesthetic shaders.",
            proj2_desc: "Android application with custom full-screen alarms and audio management.",
            proj3_desc: "Pixel art style application connected to PokeApi with interactive D-Pad controls.",
            btn_more: "See More",
            devlog_title: "Development Diary",
            dev1_desc: "How I started developing my first game in Godot and the technical challenges.",
            dev2_desc: "Improving visual performance without sacrificing aesthetics in Godot.",
            btn_video: "Watch Video",
            nav_terms: "Terms & Conditions"
        }
    };

    /**
     * Initializes Lucide icons safely
     */
    const initIcons = () => {
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        } else {
            console.warn('Lucide icons failed to load.');
        }
    };

    /**
     * Sets up IntersectionObserver for scroll animations
     */
    const initScrollReveal = () => {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    // Optional: unobserve after animating once
                    // observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        document.querySelectorAll('.fade-in').forEach(el => {
            observer.observe(el);
        });
    };

    /**
     * Highlights active nav link based on scroll position
     */
    const initNavHighlight = () => {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-link');

        window.addEventListener('scroll', () => {
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                if (scrollY >= sectionTop - 150) {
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
    };

    /**
     * Public method to change language
     */
    const setLanguage = (lang, btnElement) => {
        // Update active button
        document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.remove('active'));
        if(btnElement) btnElement.classList.add('active');

        // Translate elements
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                el.innerText = translations[lang][key];
            }
        });
    };

    return {
        init: () => {
            document.addEventListener('DOMContentLoaded', () => {
                initSmoothScroll();
                initIcons();
                initScrollReveal();
                initNavHighlight();
                
                // Add initial visible class to elements in viewport immediately
                setTimeout(() => {
                    document.querySelectorAll('.fade-in').forEach(el => {
                        const rect = el.getBoundingClientRect();
                        if(rect.top < window.innerHeight) {
                            el.classList.add('visible');
                        }
                    });
                }, 100);
            });
            console.log('%c🌌 Raul Portfolio Engine v2.0 initialized', 'color: #8b5cf6; font-weight: bold;');
        },
        setLang: setLanguage
    };
})();

// Initialize portfolio
Portfolio.init();

// Expose language toggle to global scope for onclick handlers
window.setLang = Portfolio.setLang;
