/**
 * Jebilo Denisha J - Portfolio Interaction Script
 * Features: Typewriter, IndexedDB Resume Uploader, Dynamic Filters, Scroll Animations, Draft Autosave
 */

document.addEventListener('DOMContentLoaded', () => {
    requestAnimationFrame(() => document.body.classList.add('page-loaded'));
    initHeaderScroll();
    initMobileNav();
    initTypewriter();
    initScrollAnimations();
    initSkillTabs();
    initProjectLightbox();
    initResumeModal();
    initContactForm();
});

/* =========================================================================
   1. Header Scroll effect & Nav Link Tracker
   ========================================================================= */
function initHeaderScroll() {
    const header = document.querySelector('.header');
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.navbar a');

    window.addEventListener('scroll', () => {
        // Sticky Header Effect
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Active Section Link Tracker
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });
}

/* =========================================================================
   2. Mobile Navbar Toggle Menu
   ========================================================================= */
function initMobileNav() {
    const menuIcon = document.getElementById('menu-icon');
    const navbar = document.querySelector('.navbar');

    if (menuIcon && navbar) {
        menuIcon.addEventListener('click', () => {
            navbar.classList.toggle('active');
            menuIcon.classList.toggle('bx-x'); // Toggle to close icon
        });

        // Close menu on link click
        navbar.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navbar.classList.remove('active');
                menuIcon.classList.remove('bx-x');
            });
        });
    }
}

/* =========================================================================
   3. Hero Subtitle Typewriter Effect
   ========================================================================= */
function initTypewriter() {
    const words = ["Frontend Developer", "IT Graduate", "Hackathon Winner", "Problem Solver"];
    let i = 0;
    let timer;
    const typingSpan = document.getElementById('typing-text');

    if (!typingSpan) return;

    function typingEffect() {
        let word = words[i].split("");
        var loopTyping = function() {
            if (word.length > 0) {
                typingSpan.innerHTML += word.shift();
                timer = setTimeout(loopTyping, 100);
            } else {
                timer = setTimeout(deletingEffect, 2000);
            }
        };
        loopTyping();
    }

    function deletingEffect() {
        let word = words[i].split("");
        var loopDeleting = function() {
            if (word.length > 0) {
                word.pop();
                typingSpan.innerHTML = word.join("");
                timer = setTimeout(loopDeleting, 60);
            } else {
                if (words.length > (i + 1)) {
                    i++;
                } else {
                    i = 0;
                }
                timer = setTimeout(typingEffect, 500);
            }
        };
        loopDeleting();
    }

    typingEffect();
}

/* =========================================================================
   4. Scroll Triggered Entrance Animations
   ========================================================================= */
function initScrollAnimations() {
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
                observer.unobserve(entry.target); // Trigger once
            }
        });
    }, observerOptions);

    fadeElements.forEach(element => {
        observer.observe(element);
    });
}

/* =========================================================================
   5. Skills Grid Switching
   ========================================================================= */
function initSkillTabs() {
    const tabBtns = document.querySelectorAll('.skills-tab-btn');
    const tabContents = document.querySelectorAll('.skills-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.getAttribute('data-tab');

            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            btn.classList.add('active');
            const activeContent = document.getElementById(`${target}-skills`);
            if (activeContent) {
                activeContent.classList.add('active');
            }
        });
    });
}



/* =========================================================================
   7. Lightbox for Project Detail View
   ========================================================================= */
const projectDetailsData = {
    agroforecast: {
        title: "AgroForecast Price Predictor",
        desc: "AgroForecast is an AI-driven agricultural commodity price forecasting platform focused on Tamil Nadu markets. By training Machine Learning models on historical pricing and seasonal weather factors, the system generates crop price projections. This empowers local farmers to identify optimal harvest/selling windows, cutting middleman dependencies and market uncertainty.",
        tech: "Machine Learning, Python, JavaScript, HTML, CSS",
        role: "ML & Frontend Developer",
        timeline: "Oct 2024 - Nov 2024"
    },
    infrageni: {
        title: "Infrageni NLP Grievance Portal",
        desc: "An automated student grievance system that utilizes Natural Language Processing (NLP) to categorize issues logged by students (e.g. electrical failures, plumbing problems). The portal processes text descriptions, estimates risk priority levels, and auto-assigns tasks to active maintenance personnel to maximize facility uptime.",
        tech: "NLP, Python, JavaScript, MySQL, React.js",
        role: "Fullstack Developer",
        timeline: "Jan 2025 - Mar 2025"
    },
    tourist: {
        title: "Tourist Planner (TN Destination Route)",
        desc: "An optimization website mapping tourist nodes in Tamil Nadu. It implements Dijkstra's Algorithm in frontend JavaScript to calculate the shortest path, travel times, and fuel-efficient routes between multi-city destinations. Designed with a clean dashboard offering interactive maps and custom travel stop schedules.",
        tech: "Dijkstra's Algorithm, JavaScript, HTML, CSS",
        role: "Lead UI Developer",
        timeline: "Feb 2024 - Apr 2024"
    },
    weather: {
        title: "Interactive Weather App",
        desc: "A responsive, API-driven weather station dashboard. It fetches real-time meteorological metrics, humidity levels, wind speed, and UV indexes for global locations using OpenWeatherMap API. Employs dynamic backdrop visual transitions depending on the current weather condition.",
        tech: "Web API, JavaScript, HTML, CSS",
        role: "Frontend Developer",
        timeline: "Jul 2023"
    },
    tictactoe: {
        title: "Futuristic Tic-Tac-Toe",
        desc: "A polished, responsive grid game featuring micro-animations, customizable sound cues, score trackers, and an intelligent computer bot executing minimax calculations. Built completely in client-side HTML, CSS, and JS.",
        tech: "Game Logic, JavaScript, CSS Animations",
        role: "Frontend Developer",
        timeline: "Dec 2023"
    },
    datawiping: {
        title: "SIH 2025 Winner: Secure Data Wiping Tool",
        desc: "Awarded 1st Place at Smart India Hackathon (SIH) 2025. This application provides secure file shredding capabilities by executing multi-pass overwrite protocols (like DoD 5220.22-M) ensuring total data elimination from storage medium without hardware recovery risks.",
        tech: "Algorithms, Java, Python, Security Protocols",
        role: "Backend & System Design",
        timeline: "Dec 2024 - Jan 2025"
    }
};

function initProjectLightbox() {
    const lightbox = document.getElementById('project-lightbox');
    const lightboxTitle = lightbox.querySelector('.lightbox-title');
    const lightboxDesc = lightbox.querySelector('.lightbox-desc');
    const metaTech = lightbox.querySelector('.meta-tech');
    const metaRole = lightbox.querySelector('.meta-role');
    const metaTimeline = lightbox.querySelector('.meta-timeline');
    const closeBtn = lightbox.querySelector('.lightbox-close');

    document.querySelectorAll('.project-card').forEach(card => {
        card.style.cursor = 'pointer';
        card.addEventListener('click', (e) => {
            // Prevent overlay clicks or specific links from causing lightbox conflicts
            if (e.target.closest('.project-link-live')) {
                return; // Let the external live-demo link open in new tab
            }

            const detailsBtn = card.querySelector('.project-details-btn');
            if (!detailsBtn) return;
            const key = detailsBtn.getAttribute('data-project');
            const data = projectDetailsData[key];

            if (data) {
                lightboxTitle.textContent = data.title;
                lightboxDesc.textContent = data.desc;
                metaTech.textContent = data.tech;
                metaRole.textContent = data.role;
                metaTimeline.textContent = data.timeline;

                lightbox.classList.add('active');
                document.body.style.overflow = 'hidden'; // Stop background scroll
            }
        });
    });

    closeBtn.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }
}

/* =========================================================================
   8. Interactive Resume Viewer Modal
   ========================================================================= */
function initResumeModal() {
    const openResumeModalBtn = document.getElementById('open-resume-modal');
    const resumeModal = document.getElementById('resume-modal');
    const closeResumeModalBtn = document.getElementById('close-resume-modal');
    const printResumeBtn = document.getElementById('print-resume-btn');

    if (!resumeModal) return;

    // Interactive CV Modal Controls
    if (openResumeModalBtn) {
        openResumeModalBtn.addEventListener('click', () => {
            resumeModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }

    if (closeResumeModalBtn) {
        closeResumeModalBtn.addEventListener('click', () => {
            resumeModal.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    resumeModal.addEventListener('click', (e) => {
        if (e.target === resumeModal) {
            resumeModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    if (printResumeBtn) {
        printResumeBtn.addEventListener('click', () => {
            const printContent = document.getElementById('printable-resume-body').innerHTML;
            
            // Open clean print window
            const printWindow = window.open('', '_blank');
            printWindow.document.write(`
                <html>
                    <head>
                        <title>Resume - Jebilo Denisha J</title>
                        <style>
                            body { font-family: Arial, sans-serif; padding: 40px; color: #334155; }
                            h1 { text-align: center; color: #0f172a; margin-bottom: 5px; }
                            .resume-sheet-contact { display: flex; justify-content: center; gap: 15px; font-size: 0.85rem; color: #64748b; margin-bottom: 25px; border-bottom: 2px solid #334155; padding-bottom: 15px; }
                            .resume-sheet-contact a { color: #334155; text-decoration: none; }
                            .resume-sheet-section { margin-bottom: 20px; }
                            .resume-sheet-section-title { font-size: 1.1rem; font-weight: bold; color: #0f172a; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px; margin-bottom: 12px; text-transform: uppercase; }
                            .resume-sheet-item-header { display: flex; justify-content: space-between; font-weight: bold; color: #1e293b; margin-bottom: 3px; }
                            .resume-sheet-item-sub { display: flex; justify-content: space-between; font-style: italic; color: #475569; font-size: 0.88rem; margin-bottom: 6px; }
                            .resume-sheet-list { margin-left: 20px; font-size: 0.88rem; }
                            .resume-sheet-list li { margin-bottom: 4px; }
                            .resume-sheet-skills-table { width: 100%; border-collapse: collapse; }
                            .resume-sheet-skills-table td { padding: 6px 0; vertical-align: top; font-size: 0.88rem; }
                            .resume-sheet-skills-table td.label-col { font-weight: bold; width: 150px; }
                        </style>
                    </head>
                    <body>
                        ${printContent}
                        <script>
                            window.onload = function() { window.print(); window.close(); }
                        </script>
                    </body>
                </html>
            `);
            printWindow.document.close();
        });
    }
}

/* =========================================================================
   9. Contact Form (Draft Autosave & Submit Toast)
   ========================================================================= */
function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const inputs = form.querySelectorAll('input, textarea');
    
    // 1. Auto-Load Form Draft
    inputs.forEach(input => {
        const savedValue = localStorage.getItem(`draft_${input.id}`);
        if (savedValue) {
            input.value = savedValue;
            // Trigger focus styling
            const parent = input.parentElement;
            if (parent.classList.contains('form-group')) {
                input.placeholder = ""; // Remove native placeholder visual if text exists
            }
        }

        // 2. Auto-Save Draft on input
        input.addEventListener('input', () => {
            localStorage.setItem(`draft_${input.id}`, input.value);
        });
    });

    // 3. Form Submit Handler
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Perform validation
        let valid = true;
        inputs.forEach(input => {
            if (input.hasAttribute('required') && !input.value.trim()) {
                valid = false;
            }
        });

        if (!valid) {
            showToast("Error", "Please fill in all required fields.");
            return;
        }

        // Mock Send Successful
        showToast("Message Sent", "Thank you! Jebilo will respond shortly.");
        
        // Reset and clear storage
        form.reset();
        inputs.forEach(input => {
            localStorage.removeItem(`draft_${input.id}`);
        });
    });
}

/* =========================================================================
   10. Toast Notification System
   ========================================================================= */
function showToast(title, message) {
    const toastContainer = document.getElementById('toast-container');
    if (!toastContainer) return;

    // Create Toast elements dynamically
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
        <i class="bx bx-check-circle"></i>
        <div class="toast-content">
            <h4>${title}</h4>
            <p>${message}</p>
        </div>
    `;

    toastContainer.appendChild(toast);

    // Trigger entrance transition
    setTimeout(() => {
        toast.classList.add('active');
    }, 50);

    // Remove toast after delay
    setTimeout(() => {
        toast.classList.remove('active');
        setTimeout(() => {
            toast.remove();
        }, 400);
    }, 4000);
}
