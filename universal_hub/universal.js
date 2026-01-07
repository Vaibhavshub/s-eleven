
        // Desktop animation on scroll into view
        const observerOptions = {
            threshold: 0.3,
            rootMargin: '0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const cards = document.querySelectorAll('.feature-card');
                    gsap.to(cards, {
                        opacity: 1,
                        y: 0,
                        duration: 0.8,
                        stagger: 0.2,
                        ease: "power3.out"
                    });
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        const gridContainer = document.querySelector('.features-grid');
        if (gridContainer) {
            observer.observe(gridContainer);
            
            // Set initial state
            document.querySelectorAll('.feature-card').forEach(card => {
                gsap.set(card, { opacity: 0, y: 30 });
            });
        }

        // Mobile scroll snap
        const mobileScroll = document.getElementById('mobileScroll');
        if (mobileScroll) {
            let isScrolling = false;
            
            mobileScroll.addEventListener('scroll', () => {
                if (isScrolling) return;
                isScrolling = true;
                
                setTimeout(() => {
                    isScrolling = false;
                }, 100);
            });
        }

        // Smooth animation for mobile cards on view
        const mobileObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const card = entry.target;
                    gsap.to(card, {
                        opacity: 1,
                        y: 0,
                        duration: 0.6,
                        ease: "power2.out"
                    });
                }
            });
        }, { threshold: 0.5 });

        document.querySelectorAll('.mobile-feature-card').forEach(card => {
            gsap.set(card, { opacity: 0, y: 20 });
            mobileObserver.observe(card);
        });
    

        gsap.from(".video_animation video", {
    opacity: 0,
    scale: 1.1,
    duration: 1.2,
    scrollTrigger: {
        trigger: ".video_animation",
        start: "top 80%",
    }
});
