// ============================================
// MENU DATA
// ============================================

const menuItems = [
    {
        name: "Pan-Seared Duck Breast",
        description: "Tender duck with cherry gastrique and seasonal vegetables",
        price: "$34",
        category: "nonveg",
        icon: "🦆"
    },
    {
        name: "Lobster Thermidor",
        description: "Classic preparation with white wine cream sauce",
        price: "$45",
        category: "nonveg",
        icon: "🦞"
    },
    {
        name: "Beef Tenderloin",
        description: "Prime cut with truffle demi-glace and roasted mushrooms",
        price: "$52",
        category: "nonveg",
        icon: "🥩"
    },
    {
        name: "Seared Scallops",
        description: "Diver scallops with lemon beurre blanc and asparagus",
        price: "$38",
        category: "nonveg",
        icon: "🍤"
    },
    {
        name: "Wild Salmon",
        description: "Norwegian salmon with herb crust and citrus coulis",
        price: "$36",
        category: "nonveg",
        icon: "🐟"
    },
    {
        name: "Roasted Vegetable Medley",
        description: "Seasonal vegetables with truffle oil and herbs",
        price: "$28",
        category: "veg",
        icon: "🥦"
    },
    {
        name: "Burrata Salad",
        description: "Fresh burrata with heirloom tomatoes and basil oil",
        price: "$22",
        category: "veg",
        icon: "🥗"
    },
    {
        name: "Wild Mushroom Risotto",
        description: "Creamy arborio rice with porcini and parmesan",
        price: "$26",
        category: "veg",
        icon: "🍚"
    },
    {
        name: "Eggplant Parmesan",
        description: "Layers of eggplant, mozzarella, and marinara sauce",
        price: "$24",
        category: "veg",
        icon: "🍆"
    },
    {
        name: "Truffle Mac & Cheese",
        description: "Creamy pasta with white truffle and gruyere",
        price: "$28",
        category: "veg",
        icon: "🍝"
    },
    {
        name: "Champagne Cocktail",
        description: "Brut champagne with elderflower and fresh berries",
        price: "$18",
        category: "drinks",
        icon: "🍾"
    },
    {
        name: "Signature Wine Pairing",
        description: "Curated selection to complement your meal",
        price: "$60",
        category: "drinks",
        icon: "🍷"
    },
    {
        name: "Artisanal Cocktails",
        description: "Crafted by our mixologist with premium spirits",
        price: "$16",
        category: "drinks",
        icon: "🍸"
    },
    {
        name: "Fresh Pressed Juices",
        description: "Organic fruits and vegetables, freshly pressed daily",
        price: "$12",
        category: "drinks",
        icon: "🥤"
    },
    {
        name: "Espresso",
        description: "Premium single-origin espresso",
        price: "$6",
        category: "drinks",
        icon: "☕"
    }
];

// ============================================
// GALLERY IMAGES DATA
// ============================================

const galleryImages = [
    { id: 1, icon: "🍽️", title: "Gourmet Plating" },
    { id: 2, icon: "🍷", title: "Wine Selection" },
    { id: 3, icon: "👨‍🍳", title: "Chef's Table" },
    { id: 4, icon: "💡", title: "Ambient Lighting" },
    { id: 5, icon: "🌹", title: "Table Setup" },
    { id: 6, icon: "🍰", title: "Dessert Display" },
    { id: 7, icon: "🥘", title: "Kitchen View" },
    { id: 8, icon: "🏆", title: "Award Display" }
];

// ============================================
// TESTIMONIALS DATA
// ============================================

const testimonials = [
    {
        name: "Sarah Johnson",
        position: "Food Critic",
        text: "An absolutely magnificent dining experience. Every dish was a masterpiece, and the service was impeccable.",
        stars: "★★★★★"
    },
    {
        name: "Michael Chen",
        position: "Restaurant Enthusiast",
        text: "ÉLEGANCE has redefined fine dining for me. The attention to detail is extraordinary.",
        stars: "★★★★★"
    },
    {
        name: "Emma Williams",
        position: "Travel Blogger",
        text: "A culinary journey unlike any other. Every moment felt special and perfectly orchestrated.",
        stars: "★★★★★"
    },
    {
        name: "James Rodriguez",
        position: "Wine Connoisseur",
        text: "The wine pairings were exceptional. The sommelier demonstrated remarkable expertise.",
        stars: "★★★★★"
    },
    {
        name: "Lisa Anderson",
        position: "Hospitality Professional",
        text: "The service standards here set a benchmark for excellence in the industry.",
        stars: "★★★★★"
    },
    {
        name: "David Thompson",
        position: "Celebrity Chef",
        text: "Truly impressed by the execution and creativity in the kitchen. Bravo!",
        stars: "★★★★★"
    }
];

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Hide loading screen
    setTimeout(() => {
        const loadingScreen = document.getElementById('loadingScreen');
        if (loadingScreen) {
            loadingScreen.style.display = 'none';
        }
    }, 2000);

    // Initialize components
    initializeNavigation();
    initializeMenu();
    initializeGallery();
    initializeTestimonials();
    initializeScrollAnimations();
    initializeContactForm();
    initializeParallax();
});

// ============================================
// NAVIGATION
// ============================================

function initializeNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const navbar = document.getElementById('navbar');

    // Hamburger menu toggle
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            
            // Set active class
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });

    // Sticky navbar on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ============================================
// MENU SECTION
// ============================================

function initializeMenu() {
    const menuGrid = document.getElementById('menuGrid');
    const filterBtns = document.querySelectorAll('.filter-btn');

    // Render menu items
    renderMenuItems('all');

    // Filter functionality
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');
            // Render filtered items
            renderMenuItems(btn.dataset.filter);
        });
    });
}

function renderMenuItems(filter) {
    const menuGrid = document.getElementById('menuGrid');
    menuGrid.innerHTML = '';

    const filteredItems = filter === 'all' 
        ? menuItems 
        : menuItems.filter(item => item.category === filter);

    filteredItems.forEach((item, index) => {
        const menuCard = document.createElement('div');
        menuCard.className = 'menu-card';
        menuCard.style.animationDelay = `${index * 0.1}s`;
        menuCard.innerHTML = `
            <div class="menu-card-image">
                <span>${item.icon}</span>
            </div>
            <div class="menu-card-content">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <div class="menu-card-footer">
                    <span class="menu-price">${item.price}</span>
                    <span class="menu-tag">${item.category.toUpperCase()}</span>
                </div>
            </div>
        `;
        menuGrid.appendChild(menuCard);
    });
}

// ============================================
// GALLERY SECTION
// ============================================

function initializeGallery() {
    const galleryGrid = document.getElementById('galleryGrid');
    const lightbox = document.getElementById('lightbox');
    const closeLightbox = document.querySelector('.close-lightbox');
    const prevLightbox = document.querySelector('.prev-lightbox');
    const nextLightbox = document.querySelector('.next-lightbox');

    let currentImageIndex = 0;

    // Render gallery items
    galleryImages.forEach((image, index) => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.innerHTML = `<span>${image.icon}</span>`;
        galleryItem.addEventListener('click', () => {
            currentImageIndex = index;
            openLightbox(image, index);
        });
        galleryGrid.appendChild(galleryItem);
    });

    function openLightbox(image, index) {
        const lightboxImg = document.getElementById('lightboxImage');
        // Using emoji as placeholder for real images
        lightboxImg.textContent = `${image.icon} ${image.title}`;
        lightbox.classList.add('active');
    }

    closeLightbox.addEventListener('click', () => {
        lightbox.classList.remove('active');
    });

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.classList.remove('active');
        }
    });

    prevLightbox.addEventListener('click', () => {
        currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
        openLightbox(galleryImages[currentImageIndex], currentImageIndex);
    });

    nextLightbox.addEventListener('click', () => {
        currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
        openLightbox(galleryImages[currentImageIndex], currentImageIndex);
    });
}

// ============================================
// TESTIMONIALS SECTION
// ============================================

function initializeTestimonials() {
    const testimonialsTrack = document.getElementById('testimonialsTrack');
    const prevBtn = document.querySelector('.prev-testimonial');
    const nextBtn = document.querySelector('.next-testimonial');

    let currentSlide = 0;

    // Render testimonials
    testimonials.forEach(testimonial => {
        const card = document.createElement('div');
        card.className = 'testimonial-card';
        card.innerHTML = `
            <div class="testimonial-stars">${testimonial.stars}</div>
            <p class="testimonial-text">"${testimonial.text}"</p>
            <p class="testimonial-author">${testimonial.name}</p>
            <p class="testimonial-position">${testimonial.position}</p>
        `;
        testimonialsTrack.appendChild(card);
    });

    function updateSlider() {
        const cardWidth = document.querySelector('.testimonial-card').offsetWidth;
        const gap = 30;
        const offset = -(currentSlide * (cardWidth + gap));
        testimonialsTrack.style.transform = `translateX(${offset}px)`;
    }

    prevBtn.addEventListener('click', () => {
        currentSlide = Math.max(0, currentSlide - 1);
        updateSlider();
    });

    nextBtn.addEventListener('click', () => {
        const maxSlides = Math.ceil(testimonials.length / getCardsPerView());
        currentSlide = Math.min(maxSlides - 1, currentSlide + 1);
        updateSlider();
    });

    function getCardsPerView() {
        if (window.innerWidth >= 1024) return 3;
        if (window.innerWidth >= 768) return 2;
        return 1;
    }

    window.addEventListener('resize', updateSlider);
    updateSlider();
}

// ============================================
// SCROLL ANIMATIONS
// ============================================

function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all reveal elements
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(el => observer.observe(el));
}

// ============================================
// PARALLAX EFFECT
// ============================================

function initializeParallax() {
    const parallaxBg = document.getElementById('parallaxBg');

    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        parallaxBg.style.transform = `translateY(${scrolled * 0.5}px)`;
    });
}

// ============================================
// CONTACT FORM
// ============================================

function initializeContactForm() {
    const form = document.getElementById('contactForm');
    const notification = document.getElementById('notification');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Validate form
        if (validateForm()) {
            // Show success notification
            showNotification('Thank you! Your reservation request has been received.', 'success');
            
            // Reset form
            form.reset();

            // Clear error messages
            document.querySelectorAll('.error-message').forEach(msg => {
                msg.classList.remove('show');
            });
        }
    });
}

function validateForm() {
    let isValid = true;
    clearErrors();

    const name = document.getElementById('formName').value.trim();
    const email = document.getElementById('formEmail').value.trim();
    const phone = document.getElementById('formPhone').value.trim();
    const date = document.getElementById('formDate').value;
    const guests = document.getElementById('formGuests').value;

    // Validate name
    if (name.length < 2) {
        showError('nameError', 'Please enter a valid name');
        isValid = false;
    }

    // Validate email
    if (!isValidEmail(email)) {
        showError('emailError', 'Please enter a valid email address');
        isValid = false;
    }

    // Validate phone
    if (!isValidPhone(phone)) {
        showError('phoneError', 'Please enter a valid phone number');
        isValid = false;
    }

    // Validate date
    if (!date) {
        showError('dateError', 'Please select a date');
        isValid = false;
    } else {
        const selectedDate = new Date(date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (selectedDate < today) {
            showError('dateError', 'Please select a future date');
            isValid = false;
        }
    }

    // Validate guests
    if (!guests) {
        showError('guestsError', 'Please select number of guests');
        isValid = false;
    }

    return isValid;
}

function showError(id, message) {
    const errorEl = document.getElementById(id);
    errorEl.textContent = message;
    errorEl.classList.add('show');
}

function clearErrors() {
    document.querySelectorAll('.error-message').forEach(msg => {
        msg.classList.remove('show');
    });
}

function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

function isValidPhone(phone) {
    const regex = /^[\d\s\-\+\(\)]{10,}$/;
    return regex.test(phone);
}

function showNotification(message, type) {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.className = `notification ${type} show`;

    setTimeout(() => {
        notification.classList.remove('show');
    }, 4000);
}

// ============================================
// UTILITY: Active nav link on scroll
// ============================================

window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});