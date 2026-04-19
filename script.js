// ==========================================
// EMAILJS CONFIGURATION
// ==========================================
const EMAILJS_PUBLIC_KEY = "JNOG691tlSA970AZf";

// 2. Get your Service ID and Template ID from your dashboard
const EMAILJS_SERVICE_ID = "service_wlpwob4";
const EMAILJS_TEMPLATE_ID = "template_474b5h4";

(function () {
    if (EMAILJS_PUBLIC_KEY !== "YOUR_PUBLIC_KEY") {
        emailjs.init(EMAILJS_PUBLIC_KEY);
    }
})();
// ==========================================


document.addEventListener('DOMContentLoaded', () => {
    // 1. Ultra-Modern Loader Logic
    const loader = document.getElementById('modern-loader');
    const percentText = document.querySelector('.loader-percentage');
    const progressCircle = document.querySelector('.loader-circle .progress');
    const statusText = document.querySelector('.loader-status');

    const statuses = [
        "Initializing System...",
        "Loading Courses...",
        "Optimizing UI...",
        "Securing Connection...",
        "Almost Ready..."
    ];

    let percentage = 0;
    const totalCircumference = 283;

    const updateLoader = () => {
        const interval = setInterval(() => {
            percentage += Math.floor(Math.random() * 3) + 1;
            if (percentage >= 100) {
                percentage = 100;
                clearInterval(interval);
                setTimeout(finishLoading, 500);
            }

            // Update Text
            percentText.innerText = `${percentage}%`;

            // Update Circle
            const offset = totalCircumference - (percentage / 100) * totalCircumference;
            progressCircle.style.strokeDashoffset = offset;

            // Update Status Text based on progress
            const statusIndex = Math.min(Math.floor(percentage / 20), statuses.length - 1);
            statusText.innerText = statuses[statusIndex];
        }, 50);
    };

    const finishLoading = () => {
        loader.classList.add('fade-out');
        document.body.style.overflow = 'auto'; // Re-enable scroll if it was disabled
    };

    // Initialize Loader
    updateLoader();

    // Prevent scrolling during load
    document.body.style.overflow = 'hidden';


    // 2. Header Scroll Effect & Smooth Navigation
    const header = document.getElementById('main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Smooth Scrolling for Nav Links
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');

            // Only scroll if it's an internal link
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);

                if (targetElement) {
                    // Remove active class from all links
                    navLinks.forEach(l => l.classList.remove('active'));
                    // Add active class to clicked link
                    link.classList.add('active');

                    // Smooth scroll to target
                    window.scrollTo({
                        top: targetElement.offsetTop - 80, // Offset for sticky header
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Mobile Menu Toggle Logic
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinksContainer = document.querySelector('.nav-links');
    const navActions = document.querySelector('.nav-actions');

    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            const isActive = navLinksContainer.classList.toggle('nav-active');
            navActions.classList.toggle('nav-active');

            // Change toggle icon
            const icon = mobileToggle.querySelector('i');
            if (isActive) {
                icon.classList.replace('fa-bars', 'fa-xmark');
            } else {
                icon.classList.replace('fa-xmark', 'fa-bars');
            }
        });
    }

    // Close mobile menu when a link is clicked
    const allNavLinks = document.querySelectorAll('.nav-links a');
    const closeMobileMenu = () => {
        if (navLinksContainer.classList.contains('nav-active')) {
            navLinksContainer.classList.remove('nav-active');
            navActions.classList.remove('nav-active');
            const icon = mobileToggle.querySelector('i');
            icon.classList.replace('fa-xmark', 'fa-bars');
        }
    };

    allNavLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    const mobileCloseBtn = document.querySelector('.mobile-close-btn');
    if (mobileCloseBtn) {
        mobileCloseBtn.addEventListener('click', closeMobileMenu);
    }

    // 3. Web Dev Categories
    const categories = [
        { name: 'Frontend Dev', icon: 'fa-code', color: '#e9f7f4' },
        { name: 'Backend Dev', icon: 'fa-server', color: '#fef3e9' },
        { name: 'UI/UX Design', icon: 'fa-bezier-curve', color: '#f3e9fe' },
        { name: 'Full Stack', icon: 'fa-layer-group', color: '#e9f2fe' },
        { name: 'Mobile Apps', icon: 'fa-mobile-screen', color: '#fee9f3' },
        { name: 'Database', icon: 'fa-database', color: '#fefae9' },
        { name: 'Cloud Computing', icon: 'fa-cloud', color: '#e9fefe' },
        { name: 'Cyber Security', icon: 'fa-shield-halved', color: '#fee9e9' }
    ];

    const categoryList = document.getElementById('category-list');
    if (categoryList) {
        categories.forEach(cat => {
            const card = document.createElement('div');
            card.className = 'category-card';
            card.innerHTML = `
                <div class="category-icon" style="background: ${cat.color}; color: #24b19b">
                    <i class="fa-solid ${cat.icon}"></i>
                </div>
                <h3>${cat.name}</h3>
            `;
            categoryList.appendChild(card);
        });
    }

    // 4. Secure Purchase & Enrollment Logic
    const modal = document.getElementById('purchase-modal');
    const modalTitle = document.getElementById('modal-course-title');
    const closeBtn = document.querySelector('.close-modal');
    const buyEmailBtn = document.getElementById('buy-email-btn');
    const buyWhatsappBtn = document.getElementById('buy-whatsapp-btn');

    let currentSelectedCourse = "";


    const closeModal = () => {
        modal.classList.remove('active');
    };

    closeBtn.addEventListener('click', closeModal);
    window.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    // Handle clicks on the option buttons (optional: logging or triggering)
    buyEmailBtn.addEventListener('click', () => {
        // Since we updated href, the default mailto will trigger
        console.log(`Email request for: ${currentSelectedCourse}`);
    });

    // Professional Notification System
    const showNotification = (title, message, type = 'success') => {
        const wrapper = document.getElementById('toast-wrapper');
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;

        const icon = type === 'success' ? 'fa-check' : 'fa-triangle-exclamation';

        toast.innerHTML = `
            <div class="toast-icon">
                <i class="fa-solid ${icon}"></i>
            </div>
            <div class="toast-content">
                <h4>${title}</h4>
                <p>${message}</p>
            </div>
        `;

        wrapper.appendChild(toast);

        // Trigger reflow for animation
        setTimeout(() => toast.classList.add('show'), 100);

        // Remove toast after 4 seconds
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 500);
        }, 4000);
    };

    // 6. Contact Form EmailJS Integration
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = contactForm.querySelector('input[type="text"]').value;
            const email = contactForm.querySelector('input[type="email"]').value;
            const message = contactForm.querySelector('textarea').value;

            const templateParams = {
                from_name: name,
                from_email: email,
                to_name: "Instructor Sohail",
                message: message
            };

            // Professional feedback
            const submitBtn = contactForm.querySelector('button');
            const originalBtnText = submitBtn.innerText;
            submitBtn.innerText = "Sending...";
            submitBtn.disabled = true;

            // Real EmailJS sending
            emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
                .then(() => {
                    showNotification('Success!', 'Your message has been sent directly to Sohail.');
                    contactForm.reset();
                    submitBtn.innerText = originalBtnText;
                    submitBtn.disabled = false;
                }, (error) => {
                    console.error("EmailJS Error:", error);
                    showNotification('Error', 'Failed to send message. Please check your connection.', 'error');
                    submitBtn.innerText = originalBtnText;
                    submitBtn.disabled = false;
                });
        });
    }
    // 7. Advanced Scroll Reveal Logic
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    };

    const revealObserver = new IntersectionObserver(revealCallback, {
        threshold: 0.05,
        rootMargin: "0px 0px -50px 0px"
    });

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    // 8. Hero Image Floating Animation
    const heroImage = document.querySelector('.image-box');
    if (heroImage) {
        heroImage.style.animation = 'float 6s ease-in-out infinite';
    }
});

// Global function for handling purchase clicks (accessible by HTML onclick)
window.handleBuyClick = (courseTitle, isFree) => {
    const modal = document.getElementById('purchase-modal');
    const modalTitle = document.getElementById('modal-course-title');
    const buyEmailBtn = document.getElementById('buy-email-btn');
    const buyWhatsappBtn = document.getElementById('buy-whatsapp-btn');

    if (isFree) {
        // For free courses, redirect to a default link (or original course link)
        window.location.href = "https://www.youtube.com";
    } else {
        // Set course info and show the modal
        if (modalTitle) modalTitle.innerText = courseTitle;

        // Prepare WhatsApp link
        const whatsappMsg = encodeURIComponent(`Hi Instructor Sohail! I'm interested in purchasing the course: "${courseTitle}". Please share the enrollment details.`);
        if (buyWhatsappBtn) buyWhatsappBtn.href = `https://wa.me/923099938363?text=${whatsappMsg}`;

        // Prepare Email link
        const emailSubject = encodeURIComponent(`Purchase Request: ${courseTitle}`);
        const emailBody = encodeURIComponent(`Hi,\n\nI am interested in purchasing the course: "${courseTitle}".\n\nPlease let me know the payment details and how I can proceed.\n\nThank you!`);
        if (buyEmailBtn) buyEmailBtn.href = `mailto:legendsohail313@gmail.com?subject=${emailSubject}&body=${emailBody}`;

        // Open the modal
        if (modal) modal.classList.add('active');
    }
};
