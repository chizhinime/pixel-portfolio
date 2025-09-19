/* Pixel Cute Portfolio JS */
        // --- Page Loader ---
        window.onload = function() {
            const loader = document.getElementById('loader-wrapper');
            loader.classList.add('hidden');
        };

        // Dark Mode Toggle
        const themeToggle = document.getElementById('theme-toggle');
        const themeIcon = themeToggle.querySelector('i');
       
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            if (document.body.classList.contains('dark-mode')) {
                themeIcon.classList.replace('fa-moon', 'fa-sun');
                localStorage.setItem('theme', 'dark');
            } else {
                themeIcon.classList.replace('fa-sun', 'fa-moon');
                localStorage.setItem('theme', 'light');
            }
        });
       
        // Check for saved theme preference
        if (localStorage.getItem('theme') === 'dark') {
            document.body.classList.add('dark-mode');
            themeIcon.classList.replace('fa-moon', 'fa-sun');
        }
       
        // Mobile Navigation
        const navToggle = document.getElementById('nav-toggle');
        const navMenu = document.getElementById('nav-menu');
       
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('show');
            const icon = navToggle.querySelector('i');
            if (navMenu.classList.contains('show')) {
                icon.classList.replace('fa-bars', 'fa-times');
            } else {
                icon.classList.replace('fa-times', 'fa-bars');
            }
        });
       
        // Close mobile nav when clicking on a link
        document.querySelectorAll('nav a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('show');
                navToggle.querySelector('i').classList.replace('fa-times', 'fa-bars');
            });
        });
       
        // Add pixel elements for decoration
        function createPixels() {
            const container = document.querySelector('.container');
            for (let i = 0; i < 20; i++) {
                const pixel = document.createElement('div');
                pixel.classList.add('pixel');
                pixel.style.left = Math.random() * 100 + '%';
                pixel.style.top = Math.random() * 100 + '%';
                pixel.style.animationDelay = Math.random() * 5 + 's';
                pixel.style.backgroundColor = ['#ff6ba9', '#7ad4b9', '#ff9ecb'][Math.floor(Math.random() * 3)];
                container.appendChild(pixel);
            }
        }
       
        createPixels();
       
        // Simple form validation
        document.querySelector('form').addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thanks for your message! I\'ll get back to you soon. ✨');
            this.reset();
        });
       
        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
               
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
               
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 20,
                        behavior: 'smooth'
                    });
                }
            });
        });

        // Scroll animations
        const animatedElements = document.querySelectorAll('.animated');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                }
            });
        }, {
            threshold: 0.1
        });

        animatedElements.forEach(el => {
            observer.observe(el);
        });

        // Update footer year
        document.querySelector('footer p').textContent = `Made with ♥ and pixels • © ${new Date().getFullYear()} Chizhinime`;
