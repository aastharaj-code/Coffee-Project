document.addEventListener("DOMContentLoaded", () => {
    // ==========================================
    // MOBILE NAVIGATION MENU
    // ==========================================
    const navLinks = document.querySelectorAll(".nav-menu .nav-link");
    const menuOpenButton = document.querySelector("#menu-open-button");
    const menuCloseButton = document.querySelector("#menu-close-button");

    const toggleMenu = (show) => {
        document.body.classList.toggle("show-mobile-menu", show);
    };

    if (menuOpenButton && menuCloseButton) {
        menuOpenButton.addEventListener("click", () => toggleMenu(true));
        menuCloseButton.addEventListener("click", () => toggleMenu(false));
    }

    // Close menu when clicking navigation links
    navLinks.forEach(link => {
        link.addEventListener("click", () => toggleMenu(false));
    });

    // Close mobile menu when clicking outside of it (on the overlay blur)
    document.addEventListener("click", (e) => {
        if (document.body.classList.contains("show-mobile-menu")) {
            // Check if click was outside nav-menu and open button
            const navMenu = document.querySelector(".nav-menu");
            if (navMenu && !navMenu.contains(e.target) && !menuOpenButton.contains(e.target)) {
                toggleMenu(false);
            }
        }
    });

    // ==========================================
    // HEADER BACKGROUND ON SCROLL
    // ==========================================
    const header = document.querySelector("header");
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Trigger once on load to set initial state

    // ==========================================
    // MENU CATEGORY FILTERING
    // ==========================================
    const filterButtons = document.querySelectorAll(".filter-btn");
    const menuItems = document.querySelectorAll(".menu-item");

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            // Remove active class from all filter buttons
            filterButtons.forEach(btn => btn.classList.remove("active"));
            // Add active class to clicked button
            button.classList.add("active");

            const filterValue = button.getAttribute("data-filter");

            menuItems.forEach(item => {
                const itemCategory = item.getAttribute("data-category");
                
                // Add fade-out transition class before toggling visibility
                if (filterValue === "all" || itemCategory === filterValue) {
                    item.classList.remove("hide");
                    // Minor delay to trigger CSS entry transition
                    setTimeout(() => {
                        item.style.opacity = "1";
                        item.style.transform = "translateY(0)";
                    }, 50);
                } else {
                    item.style.opacity = "0";
                    item.style.transform = "translateY(15px)";
                    // Wait for fade-out transition to complete before adding hide class
                    setTimeout(() => {
                        item.classList.add("hide");
                    }, 300);
                }
            });
        });
    });

    // ==========================================
    // ACTIVE NAVIGATION LINKS HIGHLIGHT ON SCROLL
    // ==========================================
    const sections = document.querySelectorAll("section");
    const navItems = document.querySelectorAll(".nav-menu .nav-link");

    const highlightNavLink = () => {
        let scrollPosition = window.scrollY + 150; // offset for nav height

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute("id");

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navItems.forEach(link => {
                    link.classList.remove("active");
                    if (link.getAttribute("href") === `#${sectionId}`) {
                        link.classList.add("active");
                    }
                });
            }
        });
        
        // Handle home active fallback when at top of page
        if (window.scrollY < 100) {
            navItems.forEach(link => link.classList.remove("active"));
            const homeLink = document.querySelector('.nav-menu a[href="#"]');
            if (homeLink) homeLink.classList.add("active");
        }
    };

    window.addEventListener("scroll", highlightNavLink);
    highlightNavLink();

    // ==========================================
    // INTERSECTION OBSERVER FOR SCROLL REVEALS
    // ==========================================
    const revealElements = document.querySelectorAll(".reveal");
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                // Once element is revealed, we can unobserve it
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // ==========================================
    // SWIPER SLIDER INITIALIZATION
    // ==========================================
    const swiper = new Swiper('.slider-wrapper', {
        loop: true,
        grabCursor: true,
        spaceBetween: 30,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
            dynamicBullets: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        breakpoints: {
            0: {
                slidesPerView: 1
            },
            768: {
                slidesPerView: 2
            },
            1024: {
                slidesPerView: 3
            }
        }
    });
});