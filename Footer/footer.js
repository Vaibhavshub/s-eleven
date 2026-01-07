

        // Mobile accordion functionality
        document.querySelectorAll('.footer-section h4').forEach(header => {
            if (header.classList.contains('section-header') && window.innerWidth < 768) {
                header.addEventListener('click', function() {
                    const list = this.nextElementSibling;
                    if (list && list.tagName === 'UL') {
                        this.classList.toggle('active');
                        list.classList.toggle('active');
                    }
                });
            }
        });

       

        // Handle window resize
        window.addEventListener('resize', () => {
            if (window.innerWidth >= 768) {
                document.querySelectorAll('.footer-section ul').forEach(ul => {
                    ul.classList.remove('active');
                });
                document.querySelectorAll('.footer-section h4').forEach(h4 => {
                    h4.classList.remove('active');
                });
            }
        });