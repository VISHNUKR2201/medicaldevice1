try {
    if (typeof gsap !== 'undefined') {
        const plugins = [];
        if (typeof ScrollTrigger !== 'undefined') plugins.push(ScrollTrigger);
        if (typeof SplitText !== 'undefined') plugins.push(SplitText);
        if (plugins.length) gsap.registerPlugin(...plugins);
    }
} catch (e) {}

document.addEventListener("DOMContentLoaded", () => {
    initMobileMenu();
    initTextAnimations(); // New advanced text animations
    initHeroAnimations();
    initMarquee();
    initAboutAnimations();
    initParallax();
    initSpecialties();
    initHomeScroll();
    initBenefitsSection();
    initWhyItWorks();
    initPureNatural();
    initHowItWorks();
    initPureNaturalCTA();
    initProductGrid();
    initFAQ();
    initTestimonials();
    initLatestBlog();
});

// Product Grid Interaction
function initProductGrid() {
    const productSection = document.getElementById('product-grid');

    if (productSection) {
        // ... (Keep existing product grid logic if any, but currently it only had cursor logic)
    }
}

// Pure Natural Interaction
function initPureNatural() {
    const pureSection = document.getElementById('pure-natural');
    const pureCursor = document.getElementById('pure-natural-cursor');
    const priceDisplay = document.getElementById('dynamic-price');

    const imgPump = document.getElementById('img-pump');
    const imgDropper = document.getElementById('img-dropper');
    const imgJar = document.getElementById('img-jar');

    if (pureSection) {
        // Price Updates
        if (imgPump) {
            imgPump.addEventListener('mouseenter', () => {
                priceDisplay.innerText = '$3,850.00';
                gsap.from(priceDisplay, { opacity: 0, y: 10, duration: 0.3 });
            });
        }
        if (imgDropper) {
            imgDropper.addEventListener('mouseenter', () => {
                priceDisplay.innerText = '$1,299.00';
                gsap.from(priceDisplay, { opacity: 0, y: 10, duration: 0.3 });
            });
        }
        if (imgJar) {
            imgJar.addEventListener('mouseenter', () => {
                priceDisplay.innerText = '$850.00';
                gsap.from(priceDisplay, { opacity: 0, y: 10, duration: 0.3 });
            });
        }
    }
}

function initPureNaturalCTA() {
    const section = document.querySelector('#pure-natural-cta');

    if (section) {
        // No cursor logic needed
    }
}

// Why It Works Interaction
function initWhyItWorks() {
    const whySection = document.getElementById('why-it-works');

    if (whySection) {
        // No cursor logic
    }
}

// How It Works Interaction
function initHowItWorks() {
    const howSection = document.getElementById('how-it-works');

    if (howSection) {
        // No cursor logic
    }
}

// Mobile Menu Toggle
function initMobileMenu() {
    const menuToggle = document.getElementById('mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navItems = document.querySelectorAll('.nav-menu li');
    const navLinks = document.querySelectorAll('.nav-menu li a');
    const dropdowns = document.querySelectorAll('.nav-menu .dropdown');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            const isActive = navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');

            if (isActive) {
                // Staggered slide-in animation
                if (typeof gsap !== 'undefined') {
                    gsap.to(navItems, {
                        opacity: 1,
                        x: 0,
                        duration: 0.5,
                        stagger: 0.08,
                        ease: "power3.out",
                        delay: 0.2
                    });
                }
                document.body.style.overflow = 'hidden';
            } else {
                // Reset for next open
                if (typeof gsap !== 'undefined') {
                    gsap.set(navItems, { opacity: 0, x: 50 });
                }
                document.body.style.overflow = '';
                // Close all dropdowns
                dropdowns.forEach(dropdown => dropdown.classList.remove('active'));
            }
        });

        // Handle dropdown toggle in mobile menu
        dropdowns.forEach(dropdown => {
            const dropdownLink = dropdown.querySelector('a');
            const dropdownIcon = dropdown.querySelector('.dropdown-icon');

            if (dropdownLink && dropdownIcon) {
                dropdownIcon.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();

                    // Close other dropdowns
                    dropdowns.forEach(otherDropdown => {
                        if (otherDropdown !== dropdown) {
                            otherDropdown.classList.remove('active');
                        }
                    });

                    // Toggle current dropdown
                    dropdown.classList.toggle('active');
                });

                // Prevent link navigation when clicking on dropdown parent
                dropdownLink.addEventListener('click', (e) => {
                    if (window.innerWidth <= 991) {
                        e.preventDefault();
                        dropdown.classList.toggle('active');
                    }
                });
            }
        });

        // Close menu when clicking on a non-dropdown link
        navLinks.forEach(link => {
            if (!link.closest('.dropdown-menu') && !link.querySelector('.dropdown-icon')) {
                link.addEventListener('click', () => {
                    menuToggle.classList.remove('active');
                    navMenu.classList.remove('active');
                    if (typeof gsap !== 'undefined') {
                        gsap.set(navItems, { opacity: 0, x: 50 });
                    }
                    document.body.style.overflow = '';
                    dropdowns.forEach(dropdown => dropdown.classList.remove('active'));
                });
            }
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (navMenu.classList.contains('active') &&
                !navMenu.contains(e.target) &&
                !menuToggle.contains(e.target)) {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
                if (typeof gsap !== 'undefined') {
                    gsap.set(navItems, { opacity: 0, x: 50 });
                }
                document.body.style.overflow = '';
                dropdowns.forEach(dropdown => dropdown.classList.remove('active'));
            }
        });
    }
}

// Benefits Section Interaction
function initBenefitsSection() {
    // IntersectionObserver for reveal animations
    const revealElements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach(el => observer.observe(el));
}

// Home Scroll Down Logic
function initHomeScroll() {
    const homeArrow = document.getElementById('home-scroll');
    const homeLinks = document.querySelectorAll('.nav-menu li a[href="#"]');

    // Handle arrow click
    if (homeArrow) {
        homeArrow.addEventListener('click', (e) => {
            e.preventDefault();
            const aboutSection = document.querySelector('.marquee');
            if (aboutSection) {
                aboutSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // Handle Home link click in mobile menu
    homeLinks.forEach(link => {
        if (link.textContent.includes('Home')) {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                // Scroll to top of page
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }
    });
}

// Interactive Specialties Section Logic
function initSpecialties() {
    const specSection = document.getElementById('specialties-section');
    if (!specSection) return;

    const specCursor = document.getElementById('specialties-cursor');
    const tabs = document.querySelectorAll('.tab-item');
    const tabImage = document.getElementById('specialties-image');

    // Section Entry Animation
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: specSection,
            start: "top 70%",
        }
    });

    tl.to(".specialties-header", {
        y: 0,
        opacity: 1,
        duration: 1.2,
        ease: "power4.out"
    })
        .to(".tab-item", {
            opacity: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: "power2.out"
        }, "-=0.8")
        .to(".specialties-left", {
            x: 0,
            opacity: 1,
            duration: 1.5,
            ease: "power4.out",
            onStart: () => {
                const left = document.querySelector(".specialties-left");
                if (left) gsap.set(left, { x: -80 });
            }
        }, "-=1")
        .to(".specialties-right", {
            x: 0,
            opacity: 1,
            duration: 1.5,
            ease: "power4.out",
            onStart: () => {
                const right = document.querySelector(".specialties-right");
                if (right) gsap.set(right, { x: 80 });
            }
        }, "-=1.5");


    // Tab Switching
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            if (tab.classList.contains('active')) return;

            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const newSrc = tab.getAttribute('data-image');
            const newDesc = tab.getAttribute('data-desc');
            const newPoints = JSON.parse(tab.getAttribute('data-points'));
            const specDesc = document.getElementById('specialties-desc');
            const specPoints = document.getElementById('specialties-points');

            // Animate Image
            if (tabImage) {
                gsap.to(tabImage, {
                    opacity: 0,
                    y: 30,
                    scale: 0.9,
                    duration: 0.4,
                    ease: "power2.in",
                    onComplete: () => {
                        tabImage.src = newSrc;
                        gsap.set(tabImage, { y: -30, scale: 1.1 });
                        gsap.to(tabImage, {
                            opacity: 1,
                            y: 0,
                            scale: 1,
                            duration: 0.6,
                            ease: "power3.out"
                        });
                    }
                });
            }

            // Animate Text Content
            if (specDesc && specPoints) {
                gsap.to([specDesc, specPoints], {
                    opacity: 0,
                    x: -20,
                    duration: 0.3,
                    stagger: 0.1,
                    onComplete: () => {
                        // Update Description
                        specDesc.innerText = newDesc;

                        // Update Points
                        specPoints.innerHTML = newPoints.map(point => `
                            <li>
                                <svg class="check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <polyline points="20 6 9 17 4 12" />
                                </svg>
                                ${point}
                            </li>
                        `).join('');

                        gsap.to([specDesc, specPoints], {
                            opacity: 1,
                            x: 0,
                            duration: 0.5,
                            stagger: 0.1,
                            ease: "power2.out"
                        });
                    }
                });
            }
        });
    });
}


// Hero Section Entry Animations
function initHeroAnimations() {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    const tl = gsap.timeline();

    tl.from("header", {
        y: -50,
        opacity: 0,
        duration: 1.2,
        ease: "power4.out"
    })
        .from(".hero-content .tag", {
            x: -20,
            opacity: 0,
            duration: 0.8
        }, "-=0.8")
        .from(".hero-content h1", {
            y: 60,
            opacity: 0,
            duration: 1.2,
            ease: "power4.out"
        }, "-=0.9")
        .from(".hero-btns", {
            y: 40,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        }, "-=1")
        .from(".hero-features .feature-item", {
            y: 30,
            opacity: 0,
            duration: 0.8,
            stagger: 0.15
        }, "-=0.8")
        .from(".hero-bg-circle", {
            scale: 0.5,
            opacity: 0,
            duration: 1.5,
            ease: "expo.out"
        }, "-=1.5")
        .from(".bottle-large", {
            y: 100,
            opacity: 0,
            duration: 1.5,
            ease: "power4.out"
        }, "-=1.2")
        .from(".bottle-small", {
            y: 80,
            opacity: 0,
            duration: 1.5,
            ease: "power4.out"
        }, "-=1.4")
        .from(".leaf-palm", {
            x: -100,
            opacity: 0,
            duration: 2,
            ease: "power2.out"
        }, "-=1.5");

    // Gentle floating for product area
    const productWrapper = document.querySelector('.product-wrapper');
    if (productWrapper) {
        gsap.to(productWrapper, {
            y: 15,
            duration: 3,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });
    }
}

// Infinite Marquee
function initMarquee() {
    const marqueeContent = document.querySelector('.marquee-content');
    if (marqueeContent) {
        gsap.to(marqueeContent, {
            xPercent: -50,
            repeat: -1,
            duration: 25,
            ease: "none"
        });
    }
}

// About Section Animations
function initAboutAnimations() {
    const aboutSection = document.querySelector('.about');
    if (!aboutSection) return;

    gsap.from(".about-image", {
        scrollTrigger: {
            trigger: aboutSection,
            start: "top 85%",
        },
        scale: 0.9,
        opacity: 0,
        duration: 1.5,
        ease: "power2.out"
    });

    gsap.from(".about-content > *", {
        scrollTrigger: {
            trigger: aboutSection,
            start: "top 75%",
        },
        y: 60,
        opacity: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: "power3.out"
    });
}

// Parallax Scroll Effects
function initParallax() {
    const hero = document.querySelector('.hero');
    const about = document.querySelector('.about');

    if (hero) {
        gsap.to(".bottle-large", {
            scrollTrigger: {
                trigger: hero,
                start: "top top",
                scrub: 1.5
            },
            y: 120
        });

        gsap.to(".bottle-small", {
            scrollTrigger: {
                trigger: hero,
                start: "top top",
                scrub: 1
            },
            y: 80
        });

        gsap.to(".hero-bg-circle", {
            scrollTrigger: {
                trigger: hero,
                start: "top top",
                scrub: 0.5
            },
            y: 50,
            scale: 1.1
        });
    }

    if (about) {
        gsap.to(".parallax-about", {
            scrollTrigger: {
                trigger: about,
                start: "top bottom",
                scrub: 1
            },
            y: -80
        });
    }
}

function initFAQ() {
    const faqSection = document.getElementById('faq-section');
    if (!faqSection) return;

    const faqCursor = document.getElementById('faq-cursor');
    const faqItems = document.querySelectorAll('.faq-item');


    // Accordion Logic
    faqItems.forEach(item => {
        const header = item.querySelector('.faq-item-header');
        header.addEventListener('click', () => {
            const isOpen = item.classList.contains('active');

            // Close all items EXCEPT the one being clicked
            // To allow "toggle only" feel without abrupt jump
            if (!isOpen) {
                faqItems.forEach(i => i.classList.remove('active'));
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }

            // Optional: Smooth scroll if the item is large
            if (!isOpen) {
                setTimeout(() => {
                    const rect = item.getBoundingClientRect();
                    if (rect.top < 0 || rect.bottom > window.innerHeight) {
                        item.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                    }
                }, 400);
            }
        });
    });
}

function initTestimonials() {
    const section = document.getElementById('testimonials-section');
    if (!section) return;

    const testimonialData = [
        {
            quote: '"I\'ve tried so many skincare products over the years, but nothing compares to this! My skin has never felt more hydrated and glowing. The precision in their formulas is truly medical grade."',
            name: "Sophia Martinez",
            title: "Beauty Blogger",
            initials: "SM"
        },
        {
            quote: '"The transformation in my skin texture and clarity is remarkable. Using these products feels like a daily luxury treatment at home. I can literally see the science working on my skin."',
            name: "Isabella Clarke",
            title: "Dermatology Resident",
            initials: "IC"
        }
    ];

    let currentIndex = 0;
    const cursor = document.getElementById('testi-cursor');
    const quoteEl = document.getElementById('testi-quote');
    const nameEl = document.getElementById('testi-name');
    const titleEl = document.getElementById('testi-title');
    const avatarEl = document.querySelector('.avatar-circle');
    const nextBtn = document.getElementById('next-testi');
    const prevBtn = document.getElementById('prev-testi');
    const sliderContent = document.getElementById('slider-content');


    // Slider Logic
    function updateSlider(index) {
        sliderContent.classList.add('fade-out');

        setTimeout(() => {
            const data = testimonialData[index];
            quoteEl.innerText = data.quote;
            nameEl.innerText = data.name;
            titleEl.innerText = data.title;
            avatarEl.innerText = data.initials;

            sliderContent.classList.remove('fade-out');
        }, 500);
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            currentIndex = (currentIndex + 1) % testimonialData.length;
            updateSlider(currentIndex);
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            currentIndex = (currentIndex - 1 + testimonialData.length) % testimonialData.length;
            updateSlider(currentIndex);
        });
    }
}

function initLatestBlog() {
    const blogSection = document.querySelector('.blog-section');
    if (!blogSection) return;

    // Scroll reveal for header
    gsap.from(".blog-header h2", {
        scrollTrigger: {
            trigger: blogSection,
            start: "top 80%",
        },
        y: 40,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out"
    });
}
// Advanced Text Animations using SplitText
function initTextAnimations() {
    // 1. Hero Heading Animation (Characters)
    const heroHeading = document.querySelector('.hero-content h1');
    if (heroHeading) {
        const split = new SplitText(heroHeading, { type: "chars" });
        gsap.from(split.chars, {
            y: 100,
            rotationX: -90,
            transformOrigin: "50% 50% -50px",
            opacity: 0,
            duration: 1.5,
            ease: "power4.out",
            stagger: 0.05,
            delay: 0.5
        });
    }

    // 2. Section Headings (Words & Lines)
    const sectionHeadings = document.querySelectorAll('section h2, section h3:not(.footer-title)');
    sectionHeadings.forEach(heading => {
        const split = new SplitText(heading, { type: "words,lines" });

        gsap.from(split.words, {
            scrollTrigger: {
                trigger: heading,
                start: "top 85%",
                toggleActions: "play none none none"
            },
            y: 50,
            rotationX: -60,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
            stagger: 0.1,
            transformOrigin: "50% 50% -50px"
        });
    });

    // 3. Section Paragraphs (Lines Reveal)
    const paragraphs = document.querySelectorAll('section p:not(.testi-quote)');
    paragraphs.forEach(p => {
        // Skip small/meta text if needed, but here we apply broadly
        if (p.innerText.length < 20) return;

        const split = new SplitText(p, { type: "lines" });

        gsap.from(split.lines, {
            scrollTrigger: {
                trigger: p,
                start: "top 90%",
                toggleActions: "play none none none"
            },
            opacity: 0,
            y: 20,
            rotationX: -10,
            duration: 0.8,
            ease: "power2.out",
            stagger: 0.1
        });
    });

    // 4. Staggered Feature Rows (Specific to About Us)
    const featureRows = document.querySelectorAll('.feature-row');
    const featureList = document.querySelector('.about-feature-list');
    if (featureRows.length > 0 && featureList) {
        gsap.from(featureRows, {
            scrollTrigger: {
                trigger: featureList,
                start: "top 80%",
            },
            x: -50,
            opacity: 0,
            duration: 1,
            stagger: 0.2,
            ease: "power2.out"
        });
    }

    // 5. Vision Cards Parallax
    const visionCards = document.querySelectorAll('.vision-card');
    visionCards.forEach((card, i) => {
        gsap.to(card, {
            scrollTrigger: {
                trigger: card,
                start: "top bottom",
                scrub: true
            },
            y: i % 2 === 0 ? -30 : 30,
            ease: "none"
        });
    });

    // 6. Handle Window Resize
    window.addEventListener("resize", () => {
    });
}
