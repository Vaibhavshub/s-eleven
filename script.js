// DOM Elements
const hamburger = document.getElementById('hamburger');
        const mobileMenu = document.getElementById('mobileMenu');
        const navLinks = document.getElementById('navLinks');
        const authButtons = document.getElementById('authButtons');
        const userProfile = document.getElementById('userProfile');
        const mobileAuthButtons = document.getElementById('mobileAuthButtons');
        const mobileUserProfile = document.getElementById('mobileUserProfile');

        const loginBtn = document.getElementById('loginBtn');
        const signupBtn = document.getElementById('signupBtn');
        const logoutBtn = document.getElementById('logoutBtn');
        const mobileLoginBtn = document.getElementById('mobileLoginBtn');
        const mobileSignupBtn = document.getElementById('mobileSignupBtn');
        const mobileLogoutBtn = document.getElementById('mobileLogoutBtn');

        const userName = document.getElementById('userName');
        const userAvatar = document.getElementById('userAvatar');
        const mobileUserAvatar = document.getElementById('mobileUserAvatar');

        let isLoggedIn = false;
        let currentUser = null;

        // Toggle Hamburger Menu
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            mobileMenu.classList.toggle('active');
        });

        // Close menu when link is clicked
        document.querySelectorAll('.mobile-menu a, .nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                mobileMenu.classList.remove('active');
            });
        });

        // Login Button Handler
        [loginBtn, mobileLoginBtn].forEach(btn => {
            btn.addEventListener('click', () => {
                const name = prompt('Enter your name:');
                if (name && name.trim()) {
                    login(name.trim());
                    hamburger.classList.remove('active');
                    mobileMenu.classList.remove('active');
                }
            });
        });

        // Signup Button Handler
        [signupBtn, mobileSignupBtn].forEach(btn => {
            btn.addEventListener('click', () => {
                const name = prompt('Enter your name for signup:');
                if (name && name.trim()) {
                    login(name.trim());
                    hamburger.classList.remove('active');
                    mobileMenu.classList.remove('active');
                }
            });
        });

        // Logout Button Handler
        [logoutBtn, mobileLogoutBtn].forEach(btn => {
            btn.addEventListener('click', logout);
        });

        // Login Function
        function login(name) {
            isLoggedIn = true;
            currentUser = name;
            const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

            // Update desktop
            authButtons.style.display = 'none';
            userProfile.classList.add('active');
            userName.textContent = name;
            userAvatar.textContent = initials;

            // Update mobile
            mobileAuthButtons.style.display = 'none';
            mobileUserProfile.classList.add('active');
        }

        // Logout Function
        function logout() {
            isLoggedIn = false;
            currentUser = null;

            // Update desktop
            authButtons.style.display = 'flex';
            userProfile.classList.remove('active');

            // Update mobile
            mobileAuthButtons.style.display = 'flex';
            mobileUserProfile.classList.remove('active');

            hamburger.classList.remove('active');
            mobileMenu.classList.remove('active');
        }

        // Close mobile menu on window resize
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768) {
                hamburger.classList.remove('active');
                mobileMenu.classList.remove('active');
            }
        }); 

// Carousel Elements
const carouselTrack = document.getElementById('carouselTrack');
const carouselPrev = document.getElementById('carouselPrev');
const carouselNext = document.getElementById('carouselNext');
const carouselDots = document.getElementById('carouselDots');

let cart = [];
let currentSlide = 0;
let autoPlayInterval;

const demoProducts = [
    { name: 'Professional Plan', price: 29.99 },
    { name: 'Enterprise License', price: 99.99 },
    { name: 'Premium Support', price: 49.99 },
    { name: 'Data Export Tool', price: 19.99 },
    { name: 'API Access', price: 39.99 },
    { name: 'Advanced Analytics', price: 59.99 },
    { name: 'Custom Integration', price: 149.99 }
];

// ============ CAROUSEL FUNCTIONALITY ============

function goToSlide(index) {
    const totalSlides = carouselTrack.querySelectorAll('.carousel-slide').length;
    
    // Loop around
    if (index >= totalSlides) {
        currentSlide = 0;
    } else if (index < 0) {
        currentSlide = totalSlides - 1;
    } else {
        currentSlide = index;
    }
    
    // Update carousel position
    gsap.to(carouselTrack, {
        x: -currentSlide * 100 + '%',
        duration: 0.6,
        ease: 'power2.inOut'
    });
    
    // Update dots
    document.querySelectorAll('.dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
    });
    
    // Reset auto-play
    resetAutoPlay();
}

function nextSlide() {
    goToSlide(currentSlide + 1);
}

function prevSlide() {
    goToSlide(currentSlide - 1);
}

function autoPlayCarousel() {
    autoPlayInterval = setInterval(() => {
        nextSlide();
    }, 5000); // Change slide every 5 seconds
}

function resetAutoPlay() {
    clearInterval(autoPlayInterval);
    autoPlayCarousel();
}

// Carousel Event Listeners
carouselPrev.addEventListener('click', prevSlide);
carouselNext.addEventListener('click', nextSlide);

// Dot navigation
document.querySelectorAll('.dot').forEach(dot => {
    dot.addEventListener('click', (e) => {
        const slideIndex = parseInt(e.target.getAttribute('data-slide'));
        goToSlide(slideIndex);
    });
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') prevSlide();
    if (e.key === 'ArrowRight') nextSlide();
});

// Start auto-play on load
autoPlayCarousel();

// Pause carousel on hover
const carouselWrapper = document.querySelector('.carousel-wrapper');
if (carouselWrapper) {
    carouselWrapper.addEventListener('mouseenter', () => {
        clearInterval(autoPlayInterval);
    });

    carouselWrapper.addEventListener('mouseleave', () => {
        autoPlayCarousel();
    });
}

// ============ HAMBURGER MENU FUNCTIONALITY ============

// Toggle Hamburger Menu
function toggleHamburgerMenu() {
    const isActive = hamburgerMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
    overlay.classList.toggle('active');
}

// Toggle Cart Sidebar
function toggleCartSidebar() {
    const isActive = cartSidebar.classList.toggle('active');
    overlay.classList.toggle('active');
}

// Toggle Search Modal


// Close All Menus
function closeMenus() {
    hamburgerMenu.classList.remove('active');
    hamburger.classList.remove('active');
    cartSidebar.classList.remove('active');
    searchModal.classList.remove('active');
    overlay.classList.remove('active');
}

// Event Listeners
hamburger.addEventListener('click', toggleHamburgerMenu);
menuClose.addEventListener('click', closeMenus);
cartBtn.addEventListener('click', toggleCartSidebar);
cartClose.addEventListener('click', closeMenus);
overlay.addEventListener('click', closeMenus);

// Close menus when clicking menu links
document.querySelectorAll('.menu-link').forEach(link => {
    link.addEventListener('click', closeMenus);
});

// Close hamburger menu when clicking "Get Started Free" button
document.querySelector('.menu-link-btn').addEventListener('click', closeMenus);

// ============ CART FUNCTIONALITY ============

// Add to Cart
function addToCart(item) {
    cart.push(item);
    updateCartUI();
    
    // Animate badge
    gsap.fromTo(cartBadge,
        { scale: 1.5 },
        { scale: 1, duration: 0.3 }
    );

    // Show cart with animation
    if (!cartSidebar.classList.contains('active')) {
        toggleCartSidebar();
    }
}

// Update Cart UI
function updateCartUI() {
    cartBadge.textContent = cart.length;
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-inbox"></i>
                <p>Your cart is empty</p>
            </div>
        `;
        subtotal.textContent = '0.00';
        tax.textContent = '0.00';
        cartTotal.textContent = '0.00';
    } else {
        let total = 0;
        cartItems.innerHTML = cart.map((item, index) => {
            total += item.price;
            return `
                <div class="cart-item">
                    <div class="cart-item-info">
                        <div class="cart-item-name">${item.name}</div>
                        <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                    </div>
                    <button class="remove-item" onclick="removeFromCart(${index})" title="Remove item">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
        }).join('');

        const taxAmount = (total * 0.1).toFixed(2);
        const totalAmount = (total + parseFloat(taxAmount)).toFixed(2);

        subtotal.textContent = total.toFixed(2);
        tax.textContent = taxAmount;
        cartTotal.textContent = totalAmount;
    }
}

// Remove from Cart
window.removeFromCart = function(index) {
    gsap.to(cartItems.children[index], {
        opacity: 0,
        x: -20,
        duration: 0.3,
        onComplete: () => {
            cart.splice(index, 1);
            updateCartUI();
        }
    });
};

// Demo Add Item
window.addDemoItem = function() {
    const randomProduct = demoProducts[Math.floor(Math.random() * demoProducts.length)];
    addToCart(randomProduct);
};

// ============ SEARCH FUNCTIONALITY ============

// Search Input Handler
const searchInput = document.querySelector('.search-input');
const suggestionItems = document.querySelectorAll('.suggestion-item');

searchInput.addEventListener('input', (e) => {
    if (e.target.value.length > 0) {
        document.querySelector('.search-suggestions').classList.add('show');
    } else {
        document.querySelector('.search-suggestions').classList.remove('show');
    }
});

suggestionItems.forEach(item => {
    item.addEventListener('click', () => {
        const product = demoProducts.find(p => 
            p.name.toLowerCase().includes(item.textContent.toLowerCase())
        ) || demoProducts[0];
        addToCart(product);
        closeMenus();
    });
});

// ============ PAGE LOAD ANIMATIONS ============

window.addEventListener('load', () => {
    // Navbar animation
    gsap.from('nav', {
        y: -70,
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out'
    });

    // Carousel animation
    gsap.from('.carousel-wrapper', {
        opacity: 0,
        scale: 0.95,
        duration: 0.8,
        ease: 'power2.out',
        delay: 0.2
    });

    // Hero section animation
    gsap.from('.hero-text', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: 'power2.out',
        delay: 0.3
    });

    gsap.from('.hero-image', {
        opacity: 0,
        scale: 0.9,
        duration: 0.8,
        ease: 'power2.out',
        delay: 0.4
    });

    // Feature cards animation
    gsap.from('.feature-card', {
        opacity: 0,
        y: 30,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
        delay: 0.5
    });
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            closeMenus();
        }
    });
});

const planetData = {
            features: {
                title: '<i class="fas fa-star"></i> Features',
                description: 'Discover our comprehensive suite of features designed to enhance your experience. From intuitive dashboards to powerful analytics, we provide everything you need to succeed in your journey.'
            },
            solutions: {
                title: '<i class="fas fa-lightbulb"></i> Solutions',
                description: 'Our innovative solutions are tailored to meet your unique business needs. We offer scalable, flexible, and cutting-edge solutions that help you achieve your goals efficiently.'
            },
            analytics: {
                title: '<i class="fas fa-chart-line"></i> Analytics',
                description: 'Get deep insights into your data with our advanced analytics tools. Track performance, analyze trends, and make informed decisions with real-time data visualization.'
            },
            support: {
                title: '<i class="fas fa-headset"></i> Support',
                description: '24/7 dedicated support team ready to help you. From onboarding to troubleshooting, our experts are here to ensure your success every step of the way.'
            }
        };

        function showPlanetInfo(event, planet) {
            event.stopPropagation();
            const data = planetData[planet];
            const infoContent = document.getElementById('infoContent');
            
            infoContent.innerHTML = `
                <h3>${data.title}</h3>
                <p>${data.description}</p>
                <button onclick="closePlanetInfo()">Learn More</button>
            `;
            
            document.getElementById('planetInfo').classList.add('active');
        }

        function closePlanetInfo() {
            document.getElementById('planetInfo').classList.remove('active');
        }

        // Close modal when clicking outside
        document.addEventListener('click', (e) => {
            const planetInfo = document.getElementById('planetInfo');
            if (e.target === planetInfo) {
                closePlanetInfo();
            }
        });



        // Add smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Add active state to links
const links = document.querySelectorAll('.footer-section a, .search-link');
links.forEach(link => {
    link.addEventListener('mouseenter', function() {
        this.style.transform = 'translateX(5px)';
    });
    
    link.addEventListener('mouseleave', function() {
        this.style.transform = 'translateX(0)';
    });
});

// Social media icon animations
const socialIcons = document.querySelectorAll('.social-icon');
socialIcons.forEach(icon => {
    icon.addEventListener('mouseenter', function() {
        this.style.animation = 'bounce 0.6s ease';
    });
    
    icon.addEventListener('mouseleave', function() {
        this.style.animation = 'none';
    });
});

// Add animation keyframes dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes bounce {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-8px); }
    }
    
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(style);

// Animate elements on page load
window.addEventListener('load', function() {
    const sections = document.querySelectorAll('.footer-section, .popular-searches');
    sections.forEach((section, index) => {
        section.style.animation = `fadeIn 0.6s ease ${index * 0.1}s both`;
    });
});

// Handle contact info interactions
const phoneBtn = document.querySelector('.phone');
const emailBtn = document.querySelector('.email');

if (phoneBtn) {
    phoneBtn.style.cursor = 'pointer';
    phoneBtn.addEventListener('click', function() {
        const phone = '7990387779';
        // Copy to clipboard
        navigator.clipboard.writeText(phone).then(() => {
            alert('Phone number copied to clipboard!');
        });
    });
}

if (emailBtn) {
    emailBtn.style.cursor = 'pointer';
    emailBtn.addEventListener('click', function() {
        const email = 'care@boltnutritions.com';
        // Copy to clipboard
        navigator.clipboard.writeText(email).then(() => {
            alert('Email copied to clipboard!');
        });
    });
}

// Search links functionality
const searchLinks = document.querySelectorAll('.search-link');
searchLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const searchTerm = this.textContent;
        console.log('Searching for:', searchTerm);
        // Add your search functionality here
        window.location.href = `/search?q=${encodeURIComponent(searchTerm)}`;
    });
});

// Track footer link clicks
const footerLinks = document.querySelectorAll('.footer-section a');
footerLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        const linkText = this.textContent;
        console.log('Footer link clicked:', linkText);
        // You can add analytics tracking here
    });
});

// Responsive menu toggle for mobile (optional)
function handleResponsive() {
    const width = window.innerWidth;
    const footerContainer = document.querySelector('.footer-container');
    
    if (width < 768) {
        footerContainer.style.gridTemplateColumns = '1fr';
    } else if (width < 1024) {
        footerContainer.style.gridTemplateColumns = '1fr 1fr';
    } else {
        footerContainer.style.gridTemplateColumns = '2fr 1fr 1fr 1fr';
    }
}

window.addEventListener('resize', handleResponsive);
handleResponsive();

// Add loading animation
document.addEventListener('DOMContentLoaded', function() {
    console.log('Footer loaded successfully');
    
    // Lazy load images if needed
    const images = document.querySelectorAll('img[loading="lazy"]');
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    observer.unobserve(img);
                }
            });
        });
        images.forEach(img => imageObserver.observe(img));
    }
});

