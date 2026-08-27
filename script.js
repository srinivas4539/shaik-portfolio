document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. Mobile Navigation Menu Toggle
       ========================================================================== */
    const navToggle = document.querySelector('.mobile-nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            const isOpened = navToggle.classList.contains('active');
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            navToggle.setAttribute('aria-expanded', !isOpened);
        });

        // Close menu when a link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
                navToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    /* ==========================================================================
       2. Sticky Header and Active Links on Scroll
       ========================================================================== */
    const navbar = document.querySelector('.navbar');
    const sections = document.querySelectorAll('section');

    const handleScroll = () => {
        // Sticky Header transition
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active Link highlighting based on scroll position
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120; // offset navbar height
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        if (currentSectionId) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentSectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Run once on startup

    /* ==========================================================================
       3. Intersection Observer for Fade-In Reveals & Skill Bars
       ========================================================================== */
    const revealElements = document.querySelectorAll('.reveal');
    const progressFills = document.querySelectorAll('.progress-fill');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // If it's the skills section, animate progress bars
                if (entry.target.classList.contains('skills-section') || entry.target.contains(progressFills[0])) {
                    animateProgressBars();
                }
                
                // Once active, we can stop observing it
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // Animate progress bar widths
    function animateProgressBars() {
        progressFills.forEach(fill => {
            const targetWidth = fill.getAttribute('data-progress');
            fill.style.width = targetWidth;
        });
    }

    /* ==========================================================================
       4. Interactive Languages Speech Bubbles
       ========================================================================== */
    const languageCards = document.querySelectorAll('.language-card');

    languageCards.forEach(card => {
        card.addEventListener('click', (e) => {
            e.stopPropagation();
            
            // Check if this card is already active
            const wasActive = card.classList.contains('active');
            
            // Deactivate all first
            languageCards.forEach(c => c.classList.remove('active'));
            
            // Toggle active on clicked card
            if (!wasActive) {
                card.classList.add('active');
            }
        });
    });

    // Close language bubble when clicking outside
    document.addEventListener('click', () => {
        languageCards.forEach(card => card.classList.remove('active'));
    });

    /* ==========================================================================
       5. Project Modals
       ========================================================================== */
    const modal = document.getElementById('projectModal');
    const modalClose = document.querySelector('.modal-close');
    const modalOverlay = document.querySelector('.modal-overlay');
    const modalTriggers = document.querySelectorAll('.project-modal-trigger');
    const lineFollowerContent = document.getElementById('line-follower-content');
    const communityServiceContent = document.getElementById('community-service-content');

    if (modal && modalClose && modalOverlay) {
        modalTriggers.forEach(trigger => {
            trigger.addEventListener('click', () => {
                const targetProject = trigger.getAttribute('data-project');
                
                // Hide all contents first
                lineFollowerContent.classList.add('hidden');
                communityServiceContent.classList.add('hidden');
                
                // Show requested project content
                if (targetProject === 'line-follower') {
                    lineFollowerContent.classList.remove('hidden');
                } else if (targetProject === 'community-service') {
                    communityServiceContent.classList.remove('hidden');
                }
                
                // Open modal
                modal.classList.add('active');
                document.body.style.overflow = 'hidden'; // Lock scroll
            });
        });

        const closeModal = () => {
            modal.classList.remove('active');
            document.body.style.overflow = ''; // Unlock scroll
        };

        modalClose.addEventListener('click', closeModal);
        modalOverlay.addEventListener('click', closeModal);
        
        // Escape key closes modal
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('active')) {
                closeModal();
            }
        });
    }

    /* ==========================================================================
       6. Contact Form Submission Simulation
       ========================================================================== */
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');
    const submitBtn = document.querySelector('.btn-submit');
    const successResetBtn = document.querySelector('.btn-success-reset');

    if (contactForm && formSuccess && submitBtn) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Add loading class to button
            submitBtn.classList.add('loading');
            submitBtn.disabled = true;
            
            // Grab form data
            const formData = new FormData(contactForm);
            
            // Perform actual API request to Web3Forms
            fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData
            })
            .then(async (response) => {
                let json = await response.json();
                if (response.status == 200) {
                    // Success state
                    contactForm.classList.add('hidden');
                    formSuccess.classList.add('active');
                    contactForm.reset();
                } else {
                    // Fail state (e.g. key is missing or invalid)
                    console.log(response);
                    alert(json.message || "Something went wrong. Please try again.");
                }
            })
            .catch(error => {
                console.log(error);
                alert("Network error. Please check your connection and try again.");
            })
            .finally(() => {
                submitBtn.classList.remove('loading');
                submitBtn.disabled = false;
            });
        });

        if (successResetBtn) {
            successResetBtn.addEventListener('click', () => {
                formSuccess.classList.remove('active');
                contactForm.classList.remove('hidden');
            });
        }
    }
});
