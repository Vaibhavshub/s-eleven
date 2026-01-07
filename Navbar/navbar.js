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


 