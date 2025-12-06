document.addEventListener('DOMContentLoaded', function() {
    // Hamburger menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    // Smooth scrolling function
    window.scrollToSection = function(sectionId) {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        }
    };

    // Back to top button
    const backToTop = document.getElementById('backToTop');
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });

    backToTop.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Animated counters for statistics
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumbers = entry.target.querySelectorAll('.stat-number');
                statNumbers.forEach(stat => {
                    const target = parseInt(stat.getAttribute('data-count'));
                    let current = 0;
                    const increment = target / 50;
                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= target) {
                            current = target;
                            clearInterval(timer);
                        }
                        stat.textContent = Math.floor(current);
                    }, 30);
                });
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const statsSection = document.querySelector('.anniversary-stats');
    if (statsSection) {
        observer.observe(statsSection);
    }

    // Quote slider functionality
    const quotes = document.querySelectorAll('.quote-card');
    let currentQuote = 0;

    function showNextQuote() {
        quotes[currentQuote].classList.remove('active');
        currentQuote = (currentQuote + 1) % quotes.length;
        quotes[currentQuote].classList.add('active');
    }

    // Auto-rotate quotes every 4 seconds
    setInterval(showNextQuote, 4000);

    // Initialize first quote as active
    if (quotes.length > 0) {
        quotes[0].classList.add('active');
    }

    // Music toggle functionality
    const musicToggle = document.getElementById('musicToggle');
    let isPlaying = false;

    musicToggle.addEventListener('click', function() {
        if (isPlaying) {
            this.innerHTML = '<i class="fas fa-music"></i>';
            this.style.animation = 'musicPulse 2s infinite';
            isPlaying = false;
        } else {
            this.innerHTML = '<i class="fas fa-pause"></i>';
            this.style.animation = 'musicPulse 0.5s infinite';
            isPlaying = true;
        }
    });

    // Parallax effect for hero section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });

    // Add floating animation to cards on scroll
    const cards = document.querySelectorAll('.timeline-content, .apology-card, .promise-card, .reason-card');
    
    const cardObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
                entry.target.style.opacity = '1';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    cards.forEach(card => {
        card.style.opacity = '0';
        cardObserver.observe(card);
    });

    // Add CSS animation for fadeInUp
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);

    // Heart clicking effect
    function createFloatingHeart(x, y) {
        const heart = document.createElement('div');
        heart.innerHTML = '❤️';
        heart.style.position = 'fixed';
        heart.style.left = x + 'px';
        heart.style.top = y + 'px';
        heart.style.fontSize = '20px';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '9999';
        heart.style.animation = 'floatUp 2s ease-out forwards';
        
        document.body.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 2000);
    }

    // Add CSS for floatUp animation
    const floatUpStyle = document.createElement('style');
    floatUpStyle.textContent = `
        @keyframes floatUp {
            0% {
                transform: translateY(0) scale(1);
                opacity: 1;
            }
            100% {
                transform: translateY(-100px) scale(0.5);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(floatUpStyle);

    // Add click event to create floating hearts
    document.addEventListener('click', function(e) {
        if (Math.random() < 0.3) { // 30% chance
            createFloatingHeart(e.clientX, e.clientY);
        }
    });

    // Add typewriter effect to hero title
    const heroTitle = document.querySelector('.typing-text');
    if (heroTitle) {
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        heroTitle.style.borderRight = '3px solid var(--secondary-color)';
        
        let i = 0;
        function typeWriter() {
            if (i < text.length) {
                heroTitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            } else {
                // Add blinking cursor effect
                setInterval(() => {
                    heroTitle.style.borderColor = heroTitle.style.borderColor === 'transparent' ? 'var(--secondary-color)' : 'transparent';
                }, 500);
            }
        }
        
        setTimeout(typeWriter, 1000);
    }

    // Add hover effects to navigation
    const navLnks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
            this.style.transition = 'all 0.3s ease';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Add scroll progress indicator
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 4px;
        background: linear-gradient(90deg, #ff6b9d, #ffeaa7);
        z-index: 9999;
        transition: width 0.3s ease;
        width: 0%;
    `;
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });

    // Add random sparkle effects
    function createSparkle() {
        const sparkle = document.createElement('div');
        sparkle.innerHTML = '✨';
        sparkle.style.cssText = `
            position: fixed;
            font-size: 12px;
            pointer-events: none;
            z-index: 1;
            left: ${Math.random() * window.innerWidth}px;
            top: ${Math.random() * window.innerHeight}px;
            animation: sparkleAnimation 3s ease-out forwards;
        `;
        
        document.body.appendChild(sparkle);
        
        setTimeout(() => {
            sparkle.remove();
        }, 3000);
    }

    // Add sparkle animation CSS
    const sparkleStyle = document.createElement('style');
    sparkleStyle.textContent = `
        @keyframes sparkleAnimation {
            0% {
                opacity: 0;
                transform: scale(0) rotate(0deg);
            }
            50% {
                opacity: 1;
                transform: scale(1) rotate(180deg);
            }
            100% {
                opacity: 0;
                transform: scale(0) rotate(360deg);
            }
        }
    `;
    document.head.appendChild(sparkleStyle);

    // Create sparkles periodically
    setInterval(createSparkle, 2000);

    // Add loading animation
    function showLoadingComplete() {
        const loader = document.createElement('div');
        loader.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 10000;
            animation: fadeOutLoader 1s ease 2s forwards;
        `;
        
        loader.innerHTML = `
            <div style="text-align: center; color: white;">
                <div style="font-size: 3rem; margin-bottom: 1rem;">❤️</div>
                <div style="font-size: 1.5rem; font-family: 'Dancing Script', cursive;">
                    Loading with Love...
                </div>
            </div>
        `;
        
        document.body.appendChild(loader);
        
        const fadeOutLoaderStyle = document.createElement('style');
        fadeOutLoaderStyle.textContent = `
            @keyframes fadeOutLoader {
                to {
                    opacity: 0;
                    visibility: hidden;
                }
            }
        `;
        document.head.appendChild(fadeOutLoaderStyle);
        
        setTimeout(() => {
            loader.remove();
        }, 3000);
    }

    // Show loading animation
    showLoadingComplete();

    // Add easter egg - secret message on multiple clicks
    let clickCount = 0;
    const heroImage = document.querySelector('.profile-circle');
    
    if (heroImage) {
        heroImage.addEventListener('click', function() {
            clickCount++;
            if (clickCount === 10) {
                alert('🌟 Ka Afni, kamu menemukan pesan rahasia! 🌟');
                clickCount = 0;
            }
        });
    }

    // Add dynamic background colors based on time
    function updateBackgroundByTime() {
        const hour = new Date().getHours();
        const root = document.documentElement;
        
        if (hour >= 6 && hour < 12) {
            // Morning - soft pastels
            root.style.setProperty('--gradient-1', 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)');
        } else if (hour >= 12 && hour < 18) {
            // Afternoon - warm colors
            root.style.setProperty('--gradient-1', 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)');
        } else if (hour >= 18 && hour < 22) {
            // Evening - sunset colors
            root.style.setProperty('--gradient-1', 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)');
        } else {
            // Night - deep colors
            root.style.setProperty('--gradient-1', 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)');
        }
    }

    updateBackgroundByTime();

    // Add smooth reveal animations for sections
    const sections = document.querySelectorAll('section');
    const sectionObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'slideInFromBottom 0.8s ease forwards';
            }
        });
    }, {
        threshold: 0.1
    });

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    // Add slideInFromBottom animation
    const slideInStyle = document.createElement('style');
    slideInStyle.textContent = `
        @keyframes slideInFromBottom {
            from {
                opacity: 0;
                transform: translateY(50px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(slideInStyle);

    // Add interactive hover effects to buttons
    const buttons = document.querySelectorAll('button, .cta-button');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Add celebration effect when reaching promise section
    const promiseSection = document.getElementById('promise');
    const promiseObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                celebratePromise();
                promiseObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    if (promiseSection) {
        promiseObserver.observe(promiseSection);
    }

    function celebratePromise() {
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                createFloatingHeart(
                    Math.random() * window.innerWidth,
                    window.innerHeight
                );
            }, i * 100);
        }
    }

    // Add message showing current time and personalized greeting
    function showTimeGreeting() {
        const now = new Date();
        const hour = now.getHours();
        let greeting;
        
        if (hour < 12) {
            greeting = "Selamat pagi";
        } else if (hour < 17) {
            greeting = "Selamat siang";
        } else if (hour < 21) {
            greeting = "Selamat sore";
        } else {
            greeting = "Selamat malam";
        }
        
        const greetingElement = document.createElement('div');
        greetingElement.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: rgba(255, 107, 157, 0.9);
            color: white;
            padding: 10px 15px;
            border-radius: 20px;
            font-size: 14px;
            z-index: 1000;
            animation: slideInRight 0.5s ease, fadeOutRight 0.5s ease 3s forwards;
        `;
        greetingElement.textContent = `${greeting}, Ka Afni! ❤️`;
        
        document.body.appendChild(greetingElement);
        
        const greetingStyle = document.createElement('style');
        greetingStyle.textContent = `
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes fadeOutRight {
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(greetingStyle);
        
        setTimeout(() => {
            greetingElement.remove();
        }, 3500);
    }

    // Show greeting after 2 seconds
    setTimeout(showTimeGreeting, 2000);

    console.log('💖 Website loaded with love for Nur Afni Rahmatia Moha 💖');
});