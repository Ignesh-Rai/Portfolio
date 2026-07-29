document.addEventListener('DOMContentLoaded', () => {
    
    /* ==========================================================================
       DARK/LIGHT THEME TOGGLE
       ========================================================================== */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const currentTheme = localStorage.getItem('theme');
    
    // Default is light. Check if user selected dark.
    if (currentTheme === 'dark') {
        document.documentElement.classList.add('dark-theme');
    }
    
    themeToggleBtn.addEventListener('click', () => {
        document.documentElement.classList.toggle('dark-theme');
        let theme = 'light';
        if (document.documentElement.classList.contains('dark-theme')) {
            theme = 'dark';
        }
        localStorage.setItem('theme', theme);
    });

    /* ==========================================================================
       MOBILE DRAWER MENU
       ========================================================================== */
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const mobileDrawerClose = document.getElementById('mobile-drawer-close');
    const drawerLinks = document.querySelectorAll('.drawer-link');
    
    const openDrawer = () => {
        mobileDrawer.classList.add('open');
        document.body.style.overflow = 'hidden'; // Stop background scrolling
    };
    
    const closeDrawer = () => {
        mobileDrawer.classList.remove('open');
        document.body.style.overflow = 'auto'; // Resume scrolling
    };
    
    mobileMenuToggle.addEventListener('click', openDrawer);
    mobileDrawerClose.addEventListener('click', closeDrawer);
    
    drawerLinks.forEach(link => {
        link.addEventListener('click', closeDrawer);
    });

    /* ==========================================================================
       HERO CYCLING TYPING ANIMATION
       ========================================================================== */
    const typingText = document.getElementById('typing-text');
    const roles = [
        "Mobile Applications (Flutter)",
        "Full-Stack Web Systems (Next.js)",
        "AI-Powered Workflows (Groq API)",
        "Agentic Applications"
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeDelay = 100;
    
    const typeCycle = () => {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            typingText.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typeDelay = 50; // faster deleting
        } else {
            typingText.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typeDelay = 100; // normal typing
        }
        
        if (!isDeleting && charIndex === currentRole.length) {
            typeDelay = 2000; // Pause at end of text
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typeDelay = 500; // Pause before typing next title
        }
        
        setTimeout(typeCycle, typeDelay);
    };
    
    // Start the typing animation
    typeCycle();

    /* ==========================================================================
       SCROLL REVEAL (INTERSECTION OBSERVER)
       ========================================================================== */
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Optional: Unobserve after revealing
                // revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    /* ==========================================================================
       ACTIVE NAVIGATION HIGHLIGHTS
       ========================================================================== */
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    const highlightNav = () => {
        let scrollY = window.pageYOffset;
        
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 100;
            const sectionId = current.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };
    
    window.addEventListener('scroll', highlightNav);

    /* ==========================================================================
       PROJECTS DATA & INTERACTIVE MODAL DETAILED CASE STUDY
       ========================================================================== */
    const projectsData = {
        'vox': {
            title: 'VoX — Multi-Church Community Mobile App',
            category: 'Mobile Application',
            role: 'Lead Flutter Developer',
            timeline: '2025 – Present',
            tags: ['Flutter', 'Firebase', 'Groq API', 'Cloudinary', 'Play Store'],
            description: 'VoX is a production-level, cross-platform mobile application published on Google Play. It was designed to resolve fragmentation in communication and activity logging across church communities, providing real-time data orchestration and generative reporting features.',
            image: 'assets/vox-screenshot.jpg',
            bullets: [
                'Successfully architected and built the application in Flutter, migrating legacy native Android code to a maintainable cross-platform codebase.',
                'Integrated the Groq LLM API using prompt engineering to automatically parse unstructured, conversational speech/text into structured activity reports.',
                'Designed real-time database models on Firebase Firestore, supporting smooth community communication and multi-community workspace separation.',
                'Handled secure media management via Cloudinary for instant profile uploads and file shares.',
                'Onboarded multiple church communities, currently driving live usage with a scaling target of 5,000+ members.'
            ],
            primaryLink: 'https://play.google.com/store/apps/details?id=com.diocese.vox',
            primaryLabel: 'Play Store App',
            secondaryLink: 'https://github.com/Ignesh-Rai',
            secondaryLabel: 'View GitHub'
        },
        'showcase-portal': {
            title: 'Student Project Showcase Portal',
            category: 'Web Portal',
            role: 'Full-Stack Developer',
            timeline: '2025 – 2026',
            tags: ['Next.js', 'Firebase', 'Cloudinary', 'Tailwind CSS', 'Vercel'],
            description: 'Developed and deployed a college-wide repository portal. This platform solves the friction of manual project evaluation, vetting, and showcasing by digitalizing student project pipelines and honoring top designs in a digital Hall of Fame.',
            bullets: [
                'Designed and coded the entire portal using Next.js with robust Firebase Auth authentication.',
                'Built complex multi-role access levels (Student, Faculty, Admin) allowing students to submit entries, faculty to evaluate submissions, and administrators to publish.',
                'Engineered an intelligent filtering engine allowing users to search submissions by technology, year, department, or keyword tags.',
                'Implemented the high-end "Hall of Fame" system, dynamically presenting stellar project entries.',
                'Leveraged AI-assisted programming tools (Cursor, AntiGravity) to build full validation logic, reducing building times by 40%.'
            ],
            primaryLink: 'https://spcet-project-portal.vercel.app/',
            primaryLabel: 'Live Website',
            secondaryLink: 'https://github.com/Ignesh-Rai',
            secondaryLabel: 'View Repository'
        },
        'skillmate': {
            title: 'Skillmate — Full Stack Web Platform',
            category: 'Web Application',
            role: 'Developer Intern',
            timeline: 'Jun 2025 – Jul 2025',
            tags: ['Next.js', 'TypeScript', 'MongoDB', 'Google Auth', 'CSS Grid'],
            description: 'Skillmate is an internal platform built to streamline message aggregation and dashboard summaries for team coordination. The web application integrates responsive layout modules with fully functional CRUD endpoints.',
            bullets: [
                'Coded full-stack endpoints using Next.js route handlers connecting securely to a MongoDB Atlas cluster.',
                'Implemented secure authentication with Google OAuth integration.',
                'Built dynamic dashboard views and message feeds featuring full CRUD operations (Create, Read, Update, Delete) for data operations.',
                'Contributed to code refinement, resolving structural CSS grid bugs and layout shifting, resulting in a 15% increase in UI performance.',
                'Participated in agile ceremonies, maintaining codebase sanity using strict Git workflows.'
            ],
            primaryLink: 'https://github.com/Ignesh-Rai',
            primaryLabel: 'View Repository',
            secondaryLink: '#',
            secondaryLabel: 'Internal Project'
        }
    };

    const projectModal = document.getElementById('project-modal');
    const modalClose = document.getElementById('modal-close');
    const modalContent = document.getElementById('modal-content');
    const projectCards = document.querySelectorAll('.project-card');

    const openProjectModal = (projectId) => {
        const data = projectsData[projectId];
        if (!data) return;

        // Build HTML template
        const tagsHtml = data.tags.map(tag => `<span class="tech-tag">${tag}</span>`).join('');
        const bulletsHtml = data.bullets.map(bullet => `<li>${bullet}</li>`).join('');
        
        let actionsHtml = `<a href="${data.primaryLink}" target="_blank" rel="noopener noreferrer" class="btn btn-primary"><span>${data.primaryLabel}</span></a>`;
        if (data.secondaryLink && data.secondaryLink !== '#') {
            actionsHtml += `<a href="${data.secondaryLink}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary"><span>${data.secondaryLabel}</span></a>`;
        }

        let imageHtml = '';
        if (data.image) {
            imageHtml = `
                <div class="modal-project-image-wrapper">
                    <img src="${data.image}" alt="${data.title}" class="modal-project-image">
                </div>
            `;
        }

        modalContent.innerHTML = `
            <div class="modal-body">
                <span class="badge-accent" style="margin-bottom:12px;">${data.category}</span>
                <h3 class="modal-project-title">${data.title}</h3>
                
                <div class="modal-project-meta">
                    <span>Role: <strong>${data.role}</strong></span>
                    <span>Timeline: <strong>${data.timeline}</strong></span>
                </div>

                <div class="project-tech-tags" style="margin-bottom: 24px;">
                    ${tagsHtml}
                </div>

                ${imageHtml}

                <h4 class="modal-desc-heading">Overview</h4>
                <p class="modal-project-desc">${data.description}</p>

                <h4 class="modal-desc-heading">Key Accomplishments</h4>
                <ul class="modal-bullets-list">
                    ${bulletsHtml}
                </ul>

                <div class="modal-actions-row">
                    ${actionsHtml}
                </div>
            </div>
        `;

        projectModal.classList.remove('hidden');
        document.body.style.overflow = 'hidden'; // Stop background scrolling
    };

    const closeProjectModal = () => {
        projectModal.classList.add('hidden');
        document.body.style.overflow = 'auto'; // Resume scrolling
        modalContent.innerHTML = '';
    };

    // Card click opens modal
    projectCards.forEach(card => {
        card.addEventListener('click', (e) => {
            // Prevent if clicked on regular link elements if added inside card
            if (e.target.tagName.toLowerCase() === 'a') return;
            
            const projectId = card.getAttribute('data-project-id');
            openProjectModal(projectId);
        });
    });

    modalClose.addEventListener('click', closeProjectModal);
    
    // Close on overlay background click
    projectModal.addEventListener('click', (e) => {
        if (e.target === projectModal) {
            closeProjectModal();
        }
    });

    // Close on Escape key press
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !projectModal.classList.contains('hidden')) {
            closeProjectModal();
        }
    });

    /* ==========================================================================
       CONTACT FORM ANIMATION & SIMULATION
       ========================================================================== */
    const contactForm = document.getElementById('portfolio-contact-form');
    const formSuccess = document.getElementById('form-success');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get values
            const name = document.getElementById('form-name').value;
            const email = document.getElementById('form-email').value;
            const subject = document.getElementById('form-subject').value;
            const message = document.getElementById('form-message').value;
            
            // Log for testing
            console.log('Sending message:', { name, email, subject, message });

            const submitBtn = contactForm.querySelector('.btn-submit');
            const submitBtnText = submitBtn.querySelector('span');
            
            // Animate submission
            submitBtn.disabled = true;
            submitBtnText.textContent = 'Sending...';
            
            setTimeout(() => {
                // Success State transition
                contactForm.classList.add('hidden');
                formSuccess.classList.remove('hidden');
                
                // Reset form fields
                contactForm.reset();
                
                // Transition back after 6 seconds to allow new submissions
                setTimeout(() => {
                    formSuccess.classList.add('hidden');
                    contactForm.classList.remove('hidden');
                    submitBtn.disabled = false;
                    submitBtnText.textContent = 'Send Message';
                }, 6000);

            }, 1200); // Small natural processing network delay simulation
        });
    }

});
