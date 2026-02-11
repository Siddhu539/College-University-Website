// ==========================================
// Global Variables & Constants
// ==========================================
const API_URL = window.location.origin;
const STORAGE_KEYS = {
    USERS: 'college_users',
    CURRENT_USER: 'college_current_user',
    ENROLLED_COURSES: 'college_enrolled_courses'
};

// ==========================================
// Navigation Functions
// ==========================================
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');

    // Scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        // Close menu when clicking on a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }

    // Update active nav link
    updateActiveNavLink();
}

function updateActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-links a');

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// ==========================================
// Authentication Functions
// ==========================================
function registerUser(userData) {
    const users = getFromStorage(STORAGE_KEYS.USERS) || [];
    
    // Check if email already exists
    if (users.find(u => u.email === userData.email)) {
        return { success: false, message: 'Email already registered' };
    }
    
    const newUser = {
        id: Date.now(),
        ...userData,
        createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    saveToStorage(STORAGE_KEYS.USERS, users);
    
    return { success: true, message: 'Registration successful' };
}

function loginUser(email, password) {
    const users = getFromStorage(STORAGE_KEYS.USERS) || [];
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        saveToStorage(STORAGE_KEYS.CURRENT_USER, {
            id: user.id,
            name: user.name,
            email: user.email
        });
        return { success: true, message: 'Login successful' };
    }
    
    return { success: false, message: 'Invalid email or password' };
}

function logoutUser() {
    removeFromStorage(STORAGE_KEYS.CURRENT_USER);
    window.location.href = 'login.html';
}

function getCurrentUser() {
    return getFromStorage(STORAGE_KEYS.CURRENT_USER);
}

function isLoggedIn() {
    return getCurrentUser() !== null;
}

// ==========================================
// Storage Functions
// ==========================================
function saveToStorage(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
        return true;
    } catch (e) {
        console.error('Error saving to storage:', e);
        return false;
    }
}

function getFromStorage(key) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    } catch (e) {
        console.error('Error reading from storage:', e);
        return null;
    }
}

function removeFromStorage(key) {
    try {
        localStorage.removeItem(key);
        return true;
    } catch (e) {
        console.error('Error removing from storage:', e);
        return false;
    }
}

// ==========================================
// Form Validation Functions
// ==========================================
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[0-9]{10}$/;
    return re.test(phone);
}

function validatePassword(password) {
    return password.length >= 6;
}

function showError(formGroup, message) {
    formGroup.classList.add('error');
    const errorElement = formGroup.querySelector('.error-message');
    if (errorElement) {
        errorElement.textContent = message;
    }
}

function clearError(formGroup) {
    formGroup.classList.remove('error');
}

function showToast(message, type = 'success') {
    // Create toast element
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 15px 25px;
        background: ${type === 'success' ? '#2ecc71' : '#e74c3c'};
        color: white;
        border-radius: 5px;
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(toast);
    
    // Remove after 3 seconds
    setTimeout(() => {
        toast.style.animation = 'fadeIn 0.3s ease reverse';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ==========================================
// Slider Functions
// ==========================================
function initImageSlider() {
    const slider = document.querySelector('.slider');
    if (!slider) return;
    
    const slides = slider.querySelectorAll('.slide');
    const dots = slider.querySelectorAll('.slider-dot');
    const arrows = slider.querySelectorAll('.slider-arrow');
    
    let currentSlide = 0;
    const slideCount = slides.length;
    
    if (slideCount === 0) return;
    
    // Auto slide
    let slideInterval = setInterval(() => nextSlide(), 5000);
    
    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        slides[index].classList.add('active');
        dots[index].classList.add('active');
    }
    
    function nextSlide() {
        currentSlide = (currentSlide + 1) % slideCount;
        showSlide(currentSlide);
    }
    
    function prevSlide() {
        currentSlide = (currentSlide - 1 + slideCount) % slideCount;
        showSlide(currentSlide);
    }
    
    // Arrow navigation
    arrows.forEach(arrow => {
        if (arrow.classList.contains('prev')) {
            arrow.addEventListener('click', () => {
                prevSlide();
                resetInterval();
            });
        } else {
            arrow.addEventListener('click', () => {
                nextSlide();
                resetInterval();
            });
        }
    });
    
    // Dot navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
            resetInterval();
        });
    });
    
    function resetInterval() {
        clearInterval(slideInterval);
        slideInterval = setInterval(() => nextSlide(), 5000);
    }
}

// ==========================================
// Testimonial Slider
// ==========================================
function initTestimonialSlider() {
    const slider = document.querySelector('.testimonials-slider');
    if (!slider) return;
    
    const testimonials = slider.querySelectorAll('.testimonial-item');
    const dots = slider.querySelectorAll('.testimonial-dot');
    
    let currentTestimonial = 0;
    const testimonialCount = testimonials.length;
    
    if (testimonialCount === 0) return;
    
    function showTestimonial(index) {
        testimonials.forEach(t => t.classList.remove('active'));
        dots.forEach(d => d.classList.remove('active'));
        
        testimonials[index].classList.add('active');
        dots[index].classList.add('active');
    }
    
    function nextTestimonial() {
        currentTestimonial = (currentTestimonial + 1) % testimonialCount;
        showTestimonial(currentTestimonial);
    }
    
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentTestimonial = index;
            showTestimonial(currentTestimonial);
        });
    });
    
    // Auto slide
    setInterval(nextTestimonial, 5000);
}

// ==========================================
// Counter Animation
// ==========================================
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    if (counters.length === 0) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                const duration = 2000;
                const step = target / (duration / 16);
                let current = 0;
                
                const updateCounter = () => {
                    current += step;
                    if (current < target) {
                        counter.textContent = Math.floor(current) + '+';
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target + '+';
                    }
                };
                
                updateCounter();
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => observer.observe(counter));
}

// ==========================================
// Scroll to Top
// ==========================================
function initScrollToTop() {
    const scrollBtn = document.querySelector('.scroll-top');
    
    if (!scrollBtn) return;
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            scrollBtn.classList.add('active');
        } else {
            scrollBtn.classList.remove('active');
        }
    });
    
    scrollBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ==========================================
// Modal Functions
// ==========================================
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function initModals() {
    // Close modal on background click
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });
    
    // Close buttons
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', () => {
            btn.closest('.modal').classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

// ==========================================
// Course Functions
// ==========================================
const coursesData = [
    {
        id: 1,
        title: 'Computer Science Engineering',
        category: 'engineering',
        duration: '4 Years',
        image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600',
        description: 'Comprehensive program covering algorithms, data structures, software development, and emerging technologies.',
        details: {
            eligibility: '10+2 with PCM',
            fee: '₹1,50,000 per year',
            seats: 120,
            subjects: ['Data Structures', 'Algorithms', 'DBMS', 'Operating Systems', 'Machine Learning']
        }
    },
    {
        id: 2,
        title: 'Business Administration',
        category: 'management',
        duration: '3 Years',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600',
        description: 'Develop leadership skills and business acumen with our industry-aligned management program.',
        details: {
            eligibility: '10+2 in any stream',
            fee: '₹1,20,000 per year',
            seats: 60,
            subjects: ['Marketing', 'Finance', 'HR Management', 'Operations', 'Strategic Management']
        }
    },
    {
        id: 3,
        title: 'Data Science & Analytics',
        category: 'it',
        duration: '3 Years',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600',
        description: 'Master data analysis, visualization, and predictive modeling with hands-on experience.',
        details: {
            eligibility: '10+2 with Mathematics',
            fee: '₹1,80,000 per year',
            seats: 45,
            subjects: ['Statistics', 'Python', 'R Programming', 'Machine Learning', 'Big Data']
        }
    },
    {
        id: 4,
        title: 'Biotechnology',
        category: 'science',
        duration: '4 Years',
        image: 'https://images.unsplash.com/photo-1530026186672-2cd00ffc50fe?w=600',
        description: 'Explore cutting-edge research in genetics, molecular biology, and bioengineering.',
        details: {
            eligibility: '10+2 with PCB/PCM',
            fee: '₹1,40,000 per year',
            seats: 40,
            subjects: ['Genetics', 'Biochemistry', 'Microbiology', 'Cell Biology', 'Bioinformatics']
        }
    },
    {
        id: 5,
        title: 'Digital Marketing',
        category: 'management',
        duration: '2 Years',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600',
        description: 'Learn SEO, social media marketing, content strategy, and analytics.',
        details: {
            eligibility: 'Graduate in any stream',
            fee: '₹80,000 per year',
            seats: 30,
            subjects: ['SEO', 'Social Media', 'Content Marketing', 'Analytics', 'PPC']
        }
    },
    {
        id: 6,
        title: 'Artificial Intelligence & ML',
        category: 'it',
        duration: '3 Years',
        image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600',
        description: 'Dive deep into neural networks, deep learning, and AI applications.',
        details: {
            eligibility: '10+2 with Mathematics',
            fee: '₹2,00,000 per year',
            seats: 35,
            subjects: ['Neural Networks', 'Deep Learning', 'NLP', 'Computer Vision', 'Robotics']
        }
    },
    {
        id: 7,
        title: 'Civil Engineering',
        category: 'engineering',
        duration: '4 Years',
        image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600',
        description: 'Build the future with expertise in structural, geotechnical, and construction engineering.',
        details: {
            eligibility: '10+2 with PCM',
            fee: '₹1,30,000 per year',
            seats: 100,
            subjects: ['Structural Analysis', 'Geotechnics', 'Transportation', 'Hydraulics', 'Surveying']
        }
    },
    {
        id: 8,
        title: 'Photography & Visual Arts',
        category: 'arts',
        duration: '2 Years',
        image: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=600',
        description: 'Express your creativity through professional photography and visual storytelling.',
        details: {
            eligibility: '10+2 in any stream',
            fee: '₹60,000 per year',
            seats: 25,
            subjects: ['Photography', 'Photo Editing', 'Lighting', 'Composition', 'Visual Design']
        }
    }
];

function renderCourses(courses, container) {
    if (!container) return;
    
    container.innerHTML = courses.map(course => `
        <div class="course-card" data-category="${course.category}">
            <div class="course-image">
                <img src="${course.image}" alt="${course.title}">
                <span class="course-badge">${course.category.toUpperCase()}</span>
            </div>
            <div class="course-content">
                <h3>${course.title}</h3>
                <p>${course.description.substring(0, 100)}...</p>
                <div class="course-meta">
                    <span class="course-duration">${course.duration}</span>
                    <button class="course-btn" onclick="showCourseDetails(${course.id})">View Details</button>
                </div>
            </div>
        </div>
    `).join('');
}

function filterCourses(category) {
    const filtered = category === 'all' 
        ? coursesData 
        : coursesData.filter(c => c.category === category);
    
    const container = document.querySelector('.courses-grid');
    renderCourses(filtered, container);
}

function searchCourses(query) {
    const searchTerm = query.toLowerCase();
    const filtered = coursesData.filter(course => 
        course.title.toLowerCase().includes(searchTerm) ||
        course.description.toLowerCase().includes(searchTerm) ||
        course.category.toLowerCase().includes(searchTerm)
    );
    
    const container = document.querySelector('.courses-grid');
    renderCourses(filtered, container);
}

function showCourseDetails(courseId) {
    const course = coursesData.find(c => c.id === courseId);
    if (!course) return;
    
    const modal = document.getElementById('courseModal');
    const modalTitle = modal.querySelector('.modal-header h3');
    const modalBody = modal.querySelector('.modal-body');
    
    modalTitle.textContent = course.title;
    modalBody.innerHTML = `
        <img src="${course.image}" alt="${course.title}">
        <p>${course.description}</p>
        <h4>Course Details</h4>
        <ul>
            <li><strong>Duration:</strong> ${course.duration}</li>
            <li><strong>Eligibility:</strong> ${course.details.eligibility}</li>
            <li><strong>Annual Fee:</strong> ${course.details.fee}</li>
            <li><strong>Available Seats:</strong> ${course.details.seats}</li>
        </ul>
        <h4>Key Subjects</h4>
        <ul>
            ${course.details.subjects.map(s => `<li>${s}</li>`).join('')}
        </ul>
        <div style="margin-top: 20px;">
            <a href="admission.html" class="btn btn-primary" style="width: 100%;">Apply Now</a>
        </div>
    `;
    
    openModal('courseModal');
}

function initCourseFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const searchInput = document.querySelector('.search-box input');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterCourses(btn.dataset.filter);
        });
    });
    
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchCourses(e.target.value);
        });
    }
}

// ==========================================
// Dashboard Functions
// ==========================================
function initDashboard() {
    if (!isLoggedIn()) {
        window.location.href = 'login.html';
        return;
    }
    
    const user = getCurrentUser();
    if (user) {
        // Update user name display
        const userNameElements = document.querySelectorAll('#userName');
        userNameElements.forEach(el => el.textContent = user.name);
        
        const welcomeElement = document.querySelector('#welcomeMessage');
        if (welcomeElement) {
            welcomeElement.textContent = `Welcome back, ${user.name}!`;
        }
        
        // Update auth button to show logout
        const authBtn = document.getElementById('authBtn');
        if (authBtn) {
            authBtn.textContent = 'Logout';
            authBtn.href = '#';
            authBtn.addEventListener('click', (e) => {
                e.preventDefault();
                logoutUser();
            });
        }
    }
    
    // Load enrolled courses
    loadEnrolledCourses();
    
    // Logout button
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', logoutUser);
    }
}

function loadEnrolledCourses() {
    const enrolledContainer = document.querySelector('.course-list');
    if (!enrolledContainer) return;
    
    // Dummy enrolled courses data
    const enrolledData = [
        {
            id: 1,
            title: 'Computer Science Engineering',
            progress: 75,
            thumb: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=200'
        },
        {
            id: 3,
            title: 'Data Science & Analytics',
            progress: 45,
            thumb: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=200'
        }
    ];
    
    enrolledContainer.innerHTML = enrolledData.map(course => `
        <div class="course-item">
            <img src="${course.thumb}" alt="${course.title}" class="course-thumb">
            <div class="course-details">
                <h4>${course.title}</h4>
                <p>In Progress</p>
            </div>
            <div class="course-progress">
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${course.progress}%"></div>
                </div>
                <span>${course.progress}% Complete</span>
            </div>
        </div>
    `).join('');
}

// ==========================================
// Form Handlers
// ==========================================
function initRegistrationForm() {
    const form = document.getElementById('registrationForm');
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = form.querySelector('#regName').value.trim();
        const email = form.querySelector('#regEmail').value.trim();
        const password = form.querySelector('#regPassword').value;
        const confirmPassword = form.querySelector('#regConfirmPassword').value;
        
        let isValid = true;
        
        // Name validation
        const nameGroup = form.querySelector('.form-group:nth-child(1)');
        if (name.length < 2) {
            showError(nameGroup, 'Name must be at least 2 characters');
            isValid = false;
        } else {
            clearError(nameGroup);
        }
        
        // Email validation
        const emailGroup = form.querySelector('.form-group:nth-child(2)');
        if (!validateEmail(email)) {
            showError(emailGroup, 'Please enter a valid email');
            isValid = false;
        } else {
            clearError(emailGroup);
        }
        
        // Password validation
        const passwordGroup = form.querySelector('.form-group:nth-child(3)');
        if (!validatePassword(password)) {
            showError(passwordGroup, 'Password must be at least 6 characters');
            isValid = false;
        } else {
            clearError(passwordGroup);
        }
        
        // Confirm password validation
        const confirmGroup = form.querySelector('.form-group:nth-child(4)');
        if (password !== confirmPassword) {
            showError(confirmGroup, 'Passwords do not match');
            isValid = false;
        } else {
            clearError(confirmGroup);
        }
        
        if (isValid) {
            const result = registerUser({ name, email, password });
            if (result.success) {
                showToast('Registration successful! Please login.');
                form.reset();
                setTimeout(() => {
                    window.location.href = 'login.html';
                }, 1500);
            } else {
                showToast(result.message, 'error');
            }
        }
    });
    
    // Real-time validation
    form.querySelectorAll('input').forEach(input => {
        input.addEventListener('blur', () => {
            const group = input.closest('.form-group');
            clearError(group);
        });
    });
}

function initLoginForm() {
    const form = document.getElementById('loginForm');
    if (!form) return;
    
    // Check if already logged in
    if (isLoggedIn()) {
        window.location.href = 'dashboard.html';
        return;
    }
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = form.querySelector('#loginEmail').value.trim();
        const password = form.querySelector('#loginPassword').value;
        
        let isValid = true;
        
        // Email validation
        const emailGroup = form.querySelector('.form-group:nth-child(1)');
        if (!validateEmail(email)) {
            showError(emailGroup, 'Please enter a valid email');
            isValid = false;
        } else {
            clearError(emailGroup);
        }
        
        // Password validation
        const passwordGroup = form.querySelector('.form-group:nth-child(2)');
        if (password.length === 0) {
            showError(passwordGroup, 'Password is required');
            isValid = false;
        } else {
            clearError(passwordGroup);
        }
        
        if (isValid) {
            const result = loginUser(email, password);
            if (result.success) {
                showToast('Login successful!');
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1000);
            } else {
                showToast(result.message, 'error');
            }
        }
    });
}

function initAdmissionForm() {
    const form = document.getElementById('admissionForm');
    if (!form) return;
    
    // Populate course dropdown
    const courseSelect = form.querySelector('#admissionCourse');
    if (courseSelect) {
        courseSelect.innerHTML = '<option value="">Select a Course</option>' +
            coursesData.map(c => `<option value="${c.title}">${c.title}</option>`).join('');
    }
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const fullName = form.querySelector('#fullName').value.trim();
        const email = form.querySelector('#admissionEmail').value.trim();
        const phone = form.querySelector('#phone').value.trim();
        const course = form.querySelector('#admissionCourse').value;
        const message = form.querySelector('#message').value.trim();
        
        let isValid = true;
        
        // Full Name validation
        const nameGroup = form.querySelector('.form-group:nth-child(1)');
        if (fullName.length < 2) {
            showError(nameGroup, 'Please enter your full name');
            isValid = false;
        } else {
            clearError(nameGroup);
        }
        
        // Email validation
        const emailGroup = form.querySelector('.form-group:nth-child(2)');
        if (!validateEmail(email)) {
            showError(emailGroup, 'Please enter a valid email');
            isValid = false;
        } else {
            clearError(emailGroup);
        }
        
        // Phone validation
        const phoneGroup = form.querySelector('.form-group:nth-child(3)');
        if (!validatePhone(phone)) {
            showError(phoneGroup, 'Please enter a valid 10-digit phone number');
            isValid = false;
        } else {
            clearError(phoneGroup);
        }
        
        // Course validation
        const courseGroup = form.querySelector('.form-group:nth-child(4)');
        if (!course) {
            showError(courseGroup, 'Please select a course');
            isValid = false;
        } else {
            clearError(courseGroup);
        }
        
        // Message validation
        const messageGroup = form.querySelector('.form-group:nth-child(5)');
        if (message.length < 10) {
            showError(messageGroup, 'Please enter a message (at least 10 characters)');
            isValid = false;
        } else {
            clearError(messageGroup);
        }
        
        if (isValid) {
            // Simulate form submission
            showToast('Application submitted successfully! We will contact you soon.');
            form.reset();
        }
    });
    
    // Real-time validation
    form.querySelectorAll('input, select, textarea').forEach(input => {
        input.addEventListener('blur', () => {
            const group = input.closest('.form-group');
            clearError(group);
        });
    });
}

function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = form.querySelector('#contactName').value.trim();
        const email = form.querySelector('#contactEmail').value.trim();
        const subject = form.querySelector('#contactSubject').value.trim();
        const message = form.querySelector('#contactMessage').value.trim();
        
        let isValid = true;
        
        // Name validation
        const nameGroup = form.querySelector('.form-group:nth-child(1)');
        if (name.length < 2) {
            showError(nameGroup, 'Please enter your name');
            isValid = false;
        } else {
            clearError(nameGroup);
        }
        
        // Email validation
        const emailGroup = form.querySelector('.form-group:nth-child(2)');
        if (!validateEmail(email)) {
            showError(emailGroup, 'Please enter a valid email');
            isValid = false;
        } else {
            clearError(emailGroup);
        }
        
        // Subject validation
        const subjectGroup = form.querySelector('.form-group:nth-child(3)');
        if (subject.length < 3) {
            showError(subjectGroup, 'Please enter a subject');
            isValid = false;
        } else {
            clearError(subjectGroup);
        }
        
        // Message validation
        const messageGroup = form.querySelector('.form-group:nth-child(4)');
        if (message.length < 10) {
            showError(messageGroup, 'Please enter a message (at least 10 characters)');
            isValid = false;
        } else {
            clearError(messageGroup);
        }
        
        if (isValid) {
            showToast('Message sent successfully! We will get back to you soon.');
            form.reset();
        }
    });
}

// ==========================================
// Scroll Animation
// ==========================================
function initScrollAnimations() {
    const animateElements = document.querySelectorAll('.animate-on-scroll');
    
    if (animateElements.length === 0) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });
    
    animateElements.forEach(el => observer.observe(el));
}

// ==========================================
// Mobile Menu Helper
// ==========================================
function initMobileMenu() {
    // Ensure mobile menu works on all pages
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileToggle && navLinks) {
        // Re-initialize click handlers
        mobileToggle.onclick = function() {
            this.classList.toggle('active');
            navLinks.classList.toggle('active');
        };
    }
}

// ==========================================
// Utility Functions
// ==========================================
function redirectIfLoggedIn() {
    if (isLoggedIn() && (window.location.pathname.includes('login.html') || window.location.pathname.includes('registration.html'))) {
        window.location.href = 'dashboard.html';
    }
}

function updateAuthButton() {
    const authBtn = document.getElementById('authBtn');
    if (!authBtn) return;
    
    if (isLoggedIn()) {
        const user = getCurrentUser();
        authBtn.innerHTML = '<i class="fas fa-user"></i> ' + user.name.split(' ')[0];
        authBtn.href = 'dashboard.html';
        authBtn.classList.remove('btn-primary');
        authBtn.classList.add('btn-secondary');
    }
}

// ==========================================
// Initialize Everything
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initModals();
    initScrollToTop();
    initMobileMenu();
    redirectIfLoggedIn();
    updateAuthButton();
    
    // Page-specific initializations
    const path = window.location.pathname;
    
    if (path.includes('index.html') || path === '/' || path.endsWith('/')) {
        initImageSlider();
        initTestimonialSlider();
        animateCounters();
    }
    
    if (path.includes('courses.html')) {
        const container = document.querySelector('.courses-grid');
        if (container) {
            renderCourses(coursesData, container);
        }
        initCourseFilters();
    }
    
    if (path.includes('dashboard.html')) {
        initDashboard();
    }
    
    if (path.includes('login.html')) {
        initLoginForm();
    }
    
    if (path.includes('registration.html') || path.includes('login.html')) {
        initRegistrationForm();
    }
    
    if (path.includes('admission.html')) {
        initAdmissionForm();
    }
    
    if (path.includes('contact.html')) {
        initContactForm();
    }
    
    initScrollAnimations();
});

// Make functions globally available
window.openModal = openModal;
window.closeModal = closeModal;
window.showCourseDetails = showCourseDetails;
window.filterCourses = filterCourses;
window.searchCourses = searchCourses;
window.logoutUser = logoutUser;
window.isLoggedIn = isLoggedIn;
window.getCurrentUser = getCurrentUser;
