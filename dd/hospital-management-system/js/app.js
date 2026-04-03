/**
 * Hospital Management System - Advanced JavaScript
 * Dynamic animations, interactions, and backend simulation
 */

// ========================================
// Backend Simulation using LocalStorage
// ========================================

const Storage = {
    init() {
        if (!localStorage.getItem('doctors')) {
            const defaultDoctors = [
                {
                    id: 1,
                    name: 'Dr. Sarah Johnson',
                    email: 'sarah.johnson@hospital.com',
                    password: 'doctor123',
                    specialization: 'Cardiology',
                    experience: '15 years',
                    phone: '+1 (555) 123-4567',
                    timings: 'Mon-Fri: 9:00 AM - 5:00 PM',
                    image: '../images/doctor1.jpg',
                    about: 'Dr. Sarah Johnson is a board-certified cardiologist with over 15 years of experience in treating heart conditions. She specializes in interventional cardiology and heart failure management.',
                    education: 'MD from Harvard Medical School',
                    patients: 1240
                },
                {
                    id: 2,
                    name: 'Dr. Michael Chen',
                    email: 'michael.chen@hospital.com',
                    password: 'doctor123',
                    specialization: 'Neurology',
                    experience: '12 years',
                    phone: '+1 (555) 234-5678',
                    timings: 'Mon-Wed: 10:00 AM - 6:00 PM',
                    image: '../images/doctor2.jpg',
                    about: 'Dr. Michael Chen specializes in neurological disorders and has published numerous research papers on stroke prevention and epilepsy treatment.',
                    education: 'MD from Johns Hopkins University',
                    patients: 890
                },
                {
                    id: 3,
                    name: 'Dr. Emily Williams',
                    email: 'emily.williams@hospital.com',
                    password: 'doctor123',
                    specialization: 'Pediatrics',
                    experience: '10 years',
                    phone: '+1 (555) 345-6789',
                    timings: 'Tue-Sat: 9:00 AM - 4:00 PM',
                    image: '../images/doctor3.jpg',
                    about: 'Dr. Emily Williams is a compassionate pediatrician dedicated to providing the best care for children from infancy through adolescence.',
                    education: 'MD from Stanford University',
                    patients: 1560
                },
                {
                    id: 4,
                    name: 'Dr. Robert Brown',
                    email: 'robert.brown@hospital.com',
                    password: 'doctor123',
                    specialization: 'Orthopedics',
                    experience: '18 years',
                    phone: '+1 (555) 456-7890',
                    timings: 'Mon-Thu: 8:00 AM - 4:00 PM',
                    image: '../images/doctor4.jpg',
                    about: 'Dr. Robert Brown is an expert in orthopedic surgery and sports medicine, specializing in joint replacement and arthroscopic procedures.',
                    education: 'MD from Mayo Clinic College',
                    patients: 720
                },
                {
                    id: 5,
                    name: 'Dr. Lisa Anderson',
                    email: 'lisa.anderson@hospital.com',
                    password: 'doctor123',
                    specialization: 'Dermatology',
                    experience: '8 years',
                    phone: '+1 (555) 567-8901',
                    timings: 'Wed-Sun: 10:00 AM - 7:00 PM',
                    image: '../images/doctor5.jpg',
                    about: 'Dr. Lisa Anderson specializes in medical and cosmetic dermatology, offering advanced treatments for skin conditions and aesthetic procedures.',
                    education: 'MD from UCLA Medical School',
                    patients: 980
                },
                {
                    id: 6,
                    name: 'Dr. James Wilson',
                    email: 'james.wilson@hospital.com',
                    password: 'doctor123',
                    specialization: 'General Medicine',
                    experience: '20 years',
                    phone: '+1 (555) 678-9012',
                    timings: 'Mon-Sat: 9:00 AM - 6:00 PM',
                    image: '../images/doctor6.jpg',
                    about: 'Dr. James Wilson is a highly experienced general physician with expertise in family medicine and preventive healthcare.',
                    education: 'MD from Columbia University',
                    patients: 2100
                }
            ];
            localStorage.setItem('doctors', JSON.stringify(defaultDoctors));
        }

        if (!localStorage.getItem('patients')) {
            const defaultPatients = [
                {
                    id: 1,
                    name: 'John Smith',
                    email: 'john.smith@email.com',
                    password: 'patient123',
                    age: 45,
                    phone: '+1 (555) 111-2222',
                    address: '123 Main St, New York, NY',
                    bloodGroup: 'O+',
                    allergies: 'Penicillin'
                },
                {
                    id: 2,
                    name: 'Mary Johnson',
                    email: 'mary.johnson@email.com',
                    password: 'patient123',
                    age: 32,
                    phone: '+1 (555) 222-3333',
                    address: '456 Oak Ave, Los Angeles, CA',
                    bloodGroup: 'A+',
                    allergies: 'None'
                },
                {
                    id: 3,
                    name: 'David Lee',
                    email: 'david.lee@email.com',
                    password: 'patient123',
                    age: 28,
                    phone: '+1 (555) 333-4444',
                    address: '789 Pine Rd, Chicago, IL',
                    bloodGroup: 'B-',
                    allergies: 'Shellfish'
                }
            ];
            localStorage.setItem('patients', JSON.stringify(defaultPatients));
        }

        if (!localStorage.getItem('appointments')) {
            const defaultAppointments = [
                {
                    id: 1,
                    patientId: 1,
                    patientName: 'John Smith',
                    doctorId: 1,
                    doctorName: 'Dr. Sarah Johnson',
                    date: '2024-03-15',
                    time: '10:00 AM',
                    symptoms: 'Chest pain and shortness of breath',
                    status: 'completed',
                    prescription: 'Aspirin 81mg daily, follow up in 2 weeks'
                },
                {
                    id: 2,
                    patientId: 1,
                    patientName: 'John Smith',
                    doctorId: 1,
                    doctorName: 'Dr. Sarah Johnson',
                    date: '2024-01-20',
                    time: '2:30 PM',
                    symptoms: 'Regular checkup',
                    status: 'completed',
                    prescription: 'Continue current medications'
                },
                {
                    id: 3,
                    patientId: 2,
                    patientName: 'Mary Johnson',
                    doctorId: 3,
                    doctorName: 'Dr. Emily Williams',
                    date: '2024-03-20',
                    time: '11:00 AM',
                    symptoms: 'Fever and cough',
                    status: 'scheduled',
                    prescription: ''
                }
            ];
            localStorage.setItem('appointments', JSON.stringify(defaultAppointments));
        }

        if (!localStorage.getItem('patientHistory')) {
            const defaultHistory = [
                {
                    id: 1,
                    patientId: 1,
                    name: 'John Smith',
                    age: 45,
                    disease: 'Hypertension',
                    visitDate: '2024-03-15',
                    doctor: 'Dr. Sarah Johnson',
                    prescription: 'Lisinopril 10mg daily'
                },
                {
                    id: 2,
                    patientId: 1,
                    name: 'John Smith',
                    age: 45,
                    disease: 'High Cholesterol',
                    visitDate: '2024-01-20',
                    doctor: 'Dr. Sarah Johnson',
                    prescription: 'Atorvastatin 20mg daily'
                },
                {
                    id: 3,
                    patientId: 2,
                    name: 'Mary Johnson',
                    age: 32,
                    disease: 'Migraine',
                    visitDate: '2024-02-10',
                    doctor: 'Dr. Michael Chen',
                    prescription: 'Sumatriptan 50mg as needed'
                },
                {
                    id: 4,
                    patientId: 3,
                    name: 'David Lee',
                    age: 28,
                    disease: 'Allergic Reaction',
                    visitDate: '2024-03-05',
                    doctor: 'Dr. Lisa Anderson',
                    prescription: 'Cetirizine 10mg daily'
                }
            ];
            localStorage.setItem('patientHistory', JSON.stringify(defaultHistory));
        }
    },

    get(key) {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    },

    set(key, value) {
        localStorage.setItem(key, JSON.stringify(value));
    },

    add(key, item) {
        const data = this.get(key) || [];
        item.id = Date.now();
        data.push(item);
        this.set(key, data);
        return item;
    },

    update(key, id, updates) {
        const data = this.get(key) || [];
        const index = data.findIndex(item => item.id === id);
        if (index !== -1) {
            data[index] = { ...data[index], ...updates };
            this.set(key, data);
            return data[index];
        }
        return null;
    },

    delete(key, id) {
        const data = this.get(key) || [];
        const filtered = data.filter(item => item.id !== id);
        this.set(key, filtered);
    },

    find(key, prop, value) {
        const data = this.get(key) || [];
        return data.find(item => item[prop] === value);
    },

    filter(key, prop, value) {
        const data = this.get(key) || [];
        return data.filter(item => item[prop] === value);
    }
};

// ========================================
// Authentication System
// ========================================

const Auth = {
    currentUser: null,
    userType: null,

    login(email, password, type) {
        const users = Storage.get(type === 'doctor' ? 'doctors' : 'patients') || [];
        const user = users.find(u => u.email === email && u.password === password);
        
        if (user) {
            this.currentUser = user;
            this.userType = type;
            sessionStorage.setItem('currentUser', JSON.stringify(user));
            sessionStorage.setItem('userType', type);
            return { success: true, user };
        }
        return { success: false, message: 'Invalid email or password' };
    },

    register(userData) {
        const patients = Storage.get('patients') || [];
        
        if (patients.find(p => p.email === userData.email)) {
            return { success: false, message: 'Email already registered' };
        }

        const newPatient = Storage.add('patients', userData);
        return { success: true, user: newPatient };
    },

    logout() {
        this.currentUser = null;
        this.userType = null;
        sessionStorage.removeItem('currentUser');
        sessionStorage.removeItem('userType');
        window.location.href = '../index.html';
    },

    checkAuth() {
        const user = sessionStorage.getItem('currentUser');
        const type = sessionStorage.getItem('userType');
        
        if (user && type) {
            this.currentUser = JSON.parse(user);
            this.userType = type;
            return true;
        }
        return false;
    },

    getCurrentUser() {
        return this.currentUser;
    },

    getUserType() {
        return this.userType;
    },

    requireAuth(allowedTypes = []) {
        if (!this.checkAuth()) {
            window.location.href = 'patient-login.html';
            return false;
        }
        
        if (allowedTypes.length > 0 && !allowedTypes.includes(this.userType)) {
            window.location.href = '../index.html';
            return false;
        }
        
        return true;
    }
};

// ========================================
// Form Validation
// ========================================

const Validation = {
    isValidEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    },

    isValidPhone(phone) {
        const regex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4}$/;
        return regex.test(phone);
    },

    isRequired(value) {
        return value.trim() !== '';
    },

    minLength(value, length) {
        return value.length >= length;
    },

    maxLength(value, length) {
        return value.length <= length;
    },

    isNumeric(value) {
        return !isNaN(value) && value !== '';
    },

    isValidAge(age) {
        const num = parseInt(age);
        return !isNaN(num) && num > 0 && num < 150;
    },

    isFutureDate(date) {
        const selected = new Date(date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return selected >= today;
    },

    showError(input, message) {
        const formGroup = input.closest('.form-group');
        if (formGroup) {
            input.classList.add('error');
            let errorElement = formGroup.querySelector('.error-message');
            if (!errorElement) {
                errorElement = document.createElement('span');
                errorElement.className = 'error-message';
                formGroup.appendChild(errorElement);
            }
            errorElement.textContent = message;
            errorElement.classList.add('show');
        }
    },

    clearError(input) {
        const formGroup = input.closest('.form-group');
        if (formGroup) {
            input.classList.remove('error');
            const errorElement = formGroup.querySelector('.error-message');
            if (errorElement) {
                errorElement.classList.remove('show');
            }
        }
    },

    clearAllErrors(form) {
        form.querySelectorAll('.form-control').forEach(input => {
            this.clearError(input);
        });
    },

    validateForm(form, rules) {
        let isValid = true;
        this.clearAllErrors(form);

        for (const [fieldName, fieldRules] of Object.entries(rules)) {
            const input = form.querySelector(`[name="${fieldName}"]`);
            if (!input) continue;

            const value = input.value.trim();

            for (const rule of fieldRules) {
                let valid = true;
                let message = '';

                switch (rule.type) {
                    case 'required':
                        valid = this.isRequired(value);
                        message = rule.message || 'This field is required';
                        break;
                    case 'email':
                        valid = this.isValidEmail(value);
                        message = rule.message || 'Please enter a valid email';
                        break;
                    case 'phone':
                        valid = this.isValidPhone(value);
                        message = rule.message || 'Please enter a valid phone number';
                        break;
                    case 'minLength':
                        valid = this.minLength(value, rule.value);
                        message = rule.message || `Minimum ${rule.value} characters required`;
                        break;
                    case 'maxLength':
                        valid = this.maxLength(value, rule.value);
                        message = rule.message || `Maximum ${rule.value} characters allowed`;
                        break;
                    case 'numeric':
                        valid = this.isNumeric(value);
                        message = rule.message || 'Please enter a valid number';
                        break;
                    case 'age':
                        valid = this.isValidAge(value);
                        message = rule.message || 'Please enter a valid age';
                        break;
                    case 'futureDate':
                        valid = this.isFutureDate(value);
                        message = rule.message || 'Please select a future date';
                        break;
                }

                if (!valid) {
                    this.showError(input, message);
                    isValid = false;
                    break;
                }
            }
        }

        return isValid;
    }
};

// ========================================
// UI Components with Animations
// ========================================

const UI = {
    toast(message, type = 'info', duration = 4000) {
        let container = document.querySelector('.toast-container');
        if (!container) {
            container = document.createElement('div');
            container.className = 'toast-container';
            document.body.appendChild(container);
        }

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        const icons = {
            success: 'check-circle',
            error: 'times-circle',
            warning: 'exclamation-triangle',
            info: 'info-circle'
        };

        toast.innerHTML = `
            <i class="fas fa-${icons[type]} toast-icon"></i>
            <div class="toast-content">
                <h4>${type.charAt(0).toUpperCase() + type.slice(1)}</h4>
                <p>${message}</p>
            </div>
            <button class="toast-close"><i class="fas fa-times"></i></button>
            <div class="toast-progress"></div>
        `;

        container.appendChild(toast);

        toast.querySelector('.toast-close').addEventListener('click', () => {
            this.hideToast(toast);
        });

        setTimeout(() => {
            this.hideToast(toast);
        }, duration);
    },

    hideToast(toast) {
        toast.classList.add('hiding');
        setTimeout(() => {
            toast.remove();
        }, 400);
    },

    modal(options) {
        const { title, message, type = 'info', confirmText = 'OK', cancelText = 'Cancel', onConfirm, onCancel, showCancel = false } = options;

        let overlay = document.querySelector('.modal-overlay');
        if (overlay) overlay.remove();

        overlay = document.createElement('div');
        overlay.className = 'modal-overlay';

        const icons = {
            success: 'check-circle',
            error: 'times-circle',
            warning: 'exclamation-triangle',
            info: 'info-circle'
        };

        overlay.innerHTML = `
            <div class="modal">
                <div class="modal-icon ${type}">
                    <i class="fas fa-${icons[type]}"></i>
                </div>
                <h3>${title}</h3>
                <p>${message}</p>
                <div class="modal-buttons">
                    <button class="btn btn-primary modal-confirm">${confirmText}</button>
                    ${showCancel ? `<button class="btn btn-outline modal-cancel">${cancelText}</button>` : ''}
                </div>
            </div>
        `;

        document.body.appendChild(overlay);

        setTimeout(() => overlay.classList.add('active'), 10);

        overlay.querySelector('.modal-confirm').addEventListener('click', () => {
            this.hideModal(overlay);
            if (onConfirm) onConfirm();
        });

        if (showCancel) {
            overlay.querySelector('.modal-cancel').addEventListener('click', () => {
                this.hideModal(overlay);
                if (onCancel) onCancel();
            });
        }

        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                this.hideModal(overlay);
                if (onCancel) onCancel();
            }
        });
    },

    hideModal(overlay) {
        overlay.classList.remove('active');
        setTimeout(() => overlay.remove(), 300);
    },

    showLoading(message = 'Loading...') {
        let overlay = document.querySelector('.loading-overlay');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.className = 'loading-overlay';
            overlay.innerHTML = `
                <div class="loading-content">
                    <div class="spinner"></div>
                    <p>${message}</p>
                </div>
            `;
            document.body.appendChild(overlay);
        }
        overlay.classList.add('active');
    },

    hideLoading() {
        const overlay = document.querySelector('.loading-overlay');
        if (overlay) {
            overlay.classList.remove('active');
            setTimeout(() => overlay.remove(), 300);
        }
    },

    toggleMobileMenu() {
        const navMenu = document.querySelector('.nav-menu');
        const hamburger = document.querySelector('.hamburger');
        
        if (navMenu && hamburger) {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        }
    },

    toggleSidebar() {
        const sidebar = document.querySelector('.sidebar');
        if (sidebar) {
            sidebar.classList.toggle('active');
        }
    },

    // Add ripple effect to buttons
    addRippleEffect(button) {
        button.classList.add('btn-ripple');
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            ripple.className = 'ripple';
            
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = e.clientX - rect.left - size / 2 + 'px';
            ripple.style.top = e.clientY - rect.top - size / 2 + 'px';
            
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    }
};

// ========================================
// Scroll Animations
// ========================================

const ScrollAnimations = {
    init() {
        const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach(el => observer.observe(el));
    },

    // Counter animation for stats
    animateCounter(element, target, duration = 2000) {
        let startTime = null;
        const start = 0;
        
        const step = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            
            // Easing function
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const current = Math.floor(easeOutQuart * (target - start) + start);
            
            element.textContent = current.toLocaleString();
            
            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                element.textContent = target.toLocaleString();
            }
        };
        
        window.requestAnimationFrame(step);
    }
};

// ========================================
// Navbar Scroll Effect
// ========================================

function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ========================================
// Appointment System
// ========================================

const Appointment = {
    book(appointmentData) {
        return Storage.add('appointments', appointmentData);
    },

    getAll() {
        return Storage.get('appointments') || [];
    },

    getByPatient(patientId) {
        return Storage.filter('appointments', 'patientId', patientId);
    },

    getByDoctor(doctorId) {
        return Storage.filter('appointments', 'doctorId', doctorId);
    },

    updateStatus(appointmentId, status) {
        return Storage.update('appointments', appointmentId, { status });
    },

    cancel(appointmentId) {
        Storage.delete('appointments', appointmentId);
    }
};

// ========================================
// Patient History System
// ========================================

const PatientHistory = {
    add(record) {
        return Storage.add('patientHistory', record);
    },

    getAll() {
        return Storage.get('patientHistory') || [];
    },

    getByPatient(patientId) {
        return Storage.filter('patientHistory', 'patientId', patientId);
    },

    getByDoctor(doctorName) {
        const history = this.getAll();
        return history.filter(h => h.doctor === doctorName);
    }
};

// ========================================
// Initialize Application
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    Storage.init();
    initNavbarScroll();
    ScrollAnimations.init();

    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    if (hamburger) {
        hamburger.addEventListener('click', () => UI.toggleMobileMenu());
    }

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            const navMenu = document.querySelector('.nav-menu');
            const hamburger = document.querySelector('.hamburger');
            if (navMenu) navMenu.classList.remove('active');
            if (hamburger) hamburger.classList.remove('active');
        });
    });

    // Add ripple effect to all buttons
    document.querySelectorAll('.btn').forEach(btn => {
        UI.addRippleEffect(btn);
    });

    initializePage();
});

// ========================================
// Page Initialization
// ========================================

function initializePage() {
    const path = window.location.pathname;
    const page = path.split('/').pop() || 'index.html';

    // Set active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.getAttribute('href') === page || 
            (page === '' && link.getAttribute('href') === 'index.html') ||
            (page === 'index.html' && link.getAttribute('href').includes('index.html'))) {
            link.classList.add('active');
        }
    });

    switch (page) {
        case 'index.html':
        case '':
            initHomePage();
            break;
        case 'doctor-login.html':
            initDoctorLogin();
            break;
        case 'patient-login.html':
            initPatientLogin();
            break;
        case 'appointment.html':
            initAppointmentPage();
            break;
        case 'patient-history.html':
            initPatientHistory();
            break;
        case 'doctor-profile.html':
            initDoctorProfile();
            break;
        case 'doctor-dashboard.html':
            initDoctorDashboard();
            break;
        case 'patient-dashboard.html':
            initPatientDashboard();
            break;
    }
}

// ========================================
// Home Page
// ========================================

function initHomePage() {
    // Animate stats counter
    const statItems = document.querySelectorAll('.stat-item h3');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.textContent.replace(/[^0-9]/g, ''));
                ScrollAnimations.animateCounter(entry.target, target, 2500);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statItems.forEach(stat => observer.observe(stat));

    // Add stagger animation to service cards
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        card.classList.add('animate-fade-in-up');
    });
}

// ========================================
// Doctor Login
// ========================================

function initDoctorLogin() {
    const form = document.getElementById('doctorLoginForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const rules = {
            email: [
                { type: 'required', message: 'Email is required' },
                { type: 'email', message: 'Please enter a valid email' }
            ],
            password: [
                { type: 'required', message: 'Password is required' },
                { type: 'minLength', value: 6, message: 'Password must be at least 6 characters' }
            ]
        };

        if (Validation.validateForm(form, rules)) {
            UI.showLoading('Logging in...');
            
            setTimeout(() => {
                const email = form.email.value;
                const password = form.password.value;

                const result = Auth.login(email, password, 'doctor');
                
                UI.hideLoading();
                
                if (result.success) {
                    UI.toast('Welcome back, Dr. ' + result.user.name.split(' ')[1] + '!', 'success');
                    setTimeout(() => {
                        window.location.href = 'doctor-dashboard.html';
                    }, 1500);
                } else {
                    UI.toast(result.message, 'error');
                }
            }, 800);
        }
    });
}

// ========================================
// Patient Login
// ========================================

function initPatientLogin() {
    const loginForm = document.getElementById('patientLoginForm');
    const registerForm = document.getElementById('patientRegisterForm');
    const showRegister = document.getElementById('showRegister');
    const showLogin = document.getElementById('showLogin');

    // Toggle between login and register with animation
    if (showRegister) {
        showRegister.addEventListener('click', (e) => {
            e.preventDefault();
            loginForm.style.animation = 'fadeOutLeft 0.3s ease forwards';
            setTimeout(() => {
                loginForm.classList.add('hidden');
                registerForm.classList.remove('hidden');
                registerForm.style.animation = 'fadeInRight 0.4s ease forwards';
            }, 300);
        });
    }

    if (showLogin) {
        showLogin.addEventListener('click', (e) => {
            e.preventDefault();
            registerForm.style.animation = 'fadeOutRight 0.3s ease forwards';
            setTimeout(() => {
                registerForm.classList.add('hidden');
                loginForm.classList.remove('hidden');
                loginForm.style.animation = 'fadeInLeft 0.4s ease forwards';
            }, 300);
        });
    }

    // Login form submission
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const rules = {
                email: [
                    { type: 'required', message: 'Email is required' },
                    { type: 'email', message: 'Please enter a valid email' }
                ],
                password: [
                    { type: 'required', message: 'Password is required' },
                    { type: 'minLength', value: 6, message: 'Password must be at least 6 characters' }
                ]
            };

            if (Validation.validateForm(loginForm, rules)) {
                UI.showLoading('Logging in...');
                
                setTimeout(() => {
                    const email = loginForm.email.value;
                    const password = loginForm.password.value;

                    const result = Auth.login(email, password, 'patient');
                    
                    UI.hideLoading();
                    
                    if (result.success) {
                        UI.toast('Welcome back, ' + result.user.name.split(' ')[0] + '!', 'success');
                        setTimeout(() => {
                            window.location.href = 'patient-dashboard.html';
                        }, 1500);
                    } else {
                        UI.toast(result.message, 'error');
                    }
                }, 800);
            }
        });
    }

    // Register form submission
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const rules = {
                name: [
                    { type: 'required', message: 'Full name is required' },
                    { type: 'minLength', value: 3, message: 'Name must be at least 3 characters' }
                ],
                email: [
                    { type: 'required', message: 'Email is required' },
                    { type: 'email', message: 'Please enter a valid email' }
                ],
                phone: [
                    { type: 'required', message: 'Phone number is required' },
                    { type: 'phone', message: 'Please enter a valid phone number' }
                ],
                age: [
                    { type: 'required', message: 'Age is required' },
                    { type: 'age', message: 'Please enter a valid age' }
                ],
                password: [
                    { type: 'required', message: 'Password is required' },
                    { type: 'minLength', value: 6, message: 'Password must be at least 6 characters' }
                ],
                confirmPassword: [
                    { type: 'required', message: 'Please confirm your password' }
                ]
            };

            if (Validation.validateForm(registerForm, rules)) {
                const password = registerForm.password.value;
                const confirmPassword = registerForm.confirmPassword.value;

                if (password !== confirmPassword) {
                    UI.toast('Passwords do not match', 'error');
                    return;
                }

                UI.showLoading('Creating account...');

                setTimeout(() => {
                    const userData = {
                        name: registerForm.name.value,
                        email: registerForm.email.value,
                        phone: registerForm.phone.value,
                        age: parseInt(registerForm.age.value),
                        password: password,
                        address: registerForm.address.value || '',
                        bloodGroup: registerForm.bloodGroup.value || '',
                        allergies: registerForm.allergies.value || 'None'
                    };

                    const result = Auth.register(userData);
                    
                    UI.hideLoading();
                    
                    if (result.success) {
                        UI.modal({
                            title: 'Registration Successful!',
                            message: 'Your account has been created. Please login to continue.',
                            type: 'success',
                            onConfirm: () => {
                                registerForm.classList.add('hidden');
                                loginForm.classList.remove('hidden');
                                registerForm.reset();
                            }
                        });
                    } else {
                        UI.toast(result.message, 'error');
                    }
                }, 1000);
            }
        });
    }
}

// ========================================
// Appointment Page
// ========================================

function initAppointmentPage() {
    if (!Auth.checkAuth() || Auth.getUserType() !== 'patient') {
        UI.modal({
            title: 'Login Required',
            message: 'Please login as a patient to book an appointment.',
            type: 'info',
            onConfirm: () => {
                window.location.href = 'patient-login.html';
            }
        });
        return;
    }

    // Populate doctor select with animation
    const doctorSelect = document.getElementById('doctorId');
    if (doctorSelect) {
        const doctors = Storage.get('doctors') || [];
        doctors.forEach((doctor, index) => {
            const option = document.createElement('option');
            option.value = doctor.id;
            option.textContent = `${doctor.name} - ${doctor.specialization}`;
            option.style.animationDelay = `${index * 0.05}s`;
            doctorSelect.appendChild(option);
        });
    }

    // Pre-fill patient info
    const currentUser = Auth.getCurrentUser();
    const patientNameInput = document.getElementById('patientName');
    const patientAgeInput = document.getElementById('patientAge');
    const contactNumberInput = document.getElementById('contactNumber');

    if (patientNameInput && currentUser) patientNameInput.value = currentUser.name;
    if (patientAgeInput && currentUser) patientAgeInput.value = currentUser.age;
    if (contactNumberInput && currentUser) contactNumberInput.value = currentUser.phone;

    // Set minimum date to today
    const dateInput = document.getElementById('appointmentDate');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }

    // Form submission
    const form = document.getElementById('appointmentForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const rules = {
                patientName: [{ type: 'required', message: 'Patient name is required' }],
                patientAge: [
                    { type: 'required', message: 'Age is required' },
                    { type: 'age', message: 'Please enter a valid age' }
                ],
                contactNumber: [
                    { type: 'required', message: 'Contact number is required' },
                    { type: 'phone', message: 'Please enter a valid phone number' }
                ],
                doctorId: [{ type: 'required', message: 'Please select a doctor' }],
                appointmentDate: [
                    { type: 'required', message: 'Please select a date' },
                    { type: 'futureDate', message: 'Please select a future date' }
                ],
                appointmentTime: [{ type: 'required', message: 'Please select a time' }],
                symptoms: [
                    { type: 'required', message: 'Please describe your symptoms' },
                    { type: 'minLength', value: 10, message: 'Please provide more details' }
                ]
            };

            if (Validation.validateForm(form, rules)) {
                UI.showLoading('Booking appointment...');

                setTimeout(() => {
                    const doctorId = parseInt(form.doctorId.value);
                    const doctor = Storage.get('doctors').find(d => d.id === doctorId);

                    const appointmentData = {
                        patientId: currentUser.id,
                        patientName: form.patientName.value,
                        doctorId: doctorId,
                        doctorName: doctor ? doctor.name : '',
                        date: form.appointmentDate.value,
                        time: form.appointmentTime.value,
                        symptoms: form.symptoms.value,
                        status: 'scheduled',
                        prescription: ''
                    };

                    Appointment.book(appointmentData);
                    UI.hideLoading();

                    UI.modal({
                        title: 'Appointment Booked!',
                        message: `Your appointment with ${doctor.name} on ${appointmentData.date} at ${appointmentData.time} has been scheduled successfully.`,
                        type: 'success',
                        onConfirm: () => {
                            window.location.href = 'patient-dashboard.html';
                        }
                    });
                }, 1200);
            }
        });
    }

    // Populate doctors preview
    const doctorsPreview = document.getElementById('doctorsPreview');
    if (doctorsPreview) {
        const doctors = Storage.get('doctors') || [];
        doctorsPreview.innerHTML = doctors.slice(0, 3).map((doctor, index) => `
            <div class="service-card reveal" style="animation-delay: ${index * 0.15}s">
                <div class="service-icon" style="background: url('${doctor.image || '../images/default-doctor.jpg'}') center/cover no-repeat;"></div>
                <h3>${doctor.name}</h3>
                <p><strong>${doctor.specialization}</strong></p>
                <p>${doctor.experience} experience</p>
                <a href="doctor-profile.html?id=${doctor.id}" class="btn btn-outline btn-sm" style="margin-top: 1rem;">
                    <i class="fas fa-eye"></i> View Profile
                </a>
            </div>
        `).join('');
    }
}

// ========================================
// Patient History Page
// ========================================

function initPatientHistory() {
    if (!Auth.checkAuth()) {
        window.location.href = 'patient-login.html';
        return;
    }

    const currentUser = Auth.getCurrentUser();
    const userType = Auth.getUserType();
    
    let history = [];
    if (userType === 'patient') {
        history = PatientHistory.getByPatient(currentUser.id);
    } else {
        history = PatientHistory.getByDoctor(currentUser.name);
    }

    const tableBody = document.getElementById('historyTableBody');
    if (tableBody) {
        if (history.length === 0) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="6" class="text-center" style="padding: 3rem;">
                        <i class="fas fa-folder-open" style="font-size: 3rem; color: var(--text-light); margin-bottom: 1rem; display: block;"></i>
                        No medical records found
                    </td>
                </tr>
            `;
        } else {
            tableBody.innerHTML = history.map((record, index) => `
                <tr class="reveal" style="animation-delay: ${index * 0.05}s">
                    <td>${record.name}</td>
                    <td>${record.age}</td>
                    <td><span class="badge badge-info">${record.disease}</span></td>
                    <td>${record.visitDate}</td>
                    <td>${record.doctor}</td>
                    <td>${record.prescription}</td>
                </tr>
            `).join('');
        }
    }

    // Update summary stats with animation
    const totalVisits = history.length;
    const uniqueDoctors = new Set(history.map(h => h.doctor)).size;
    const prescriptions = history.filter(h => h.prescription && h.prescription !== '').length;
    const uniqueConditions = new Set(history.map(h => h.disease)).size;

    setTimeout(() => {
        const totalVisitsEl = document.getElementById('totalVisits');
        const uniqueDoctorsEl = document.getElementById('uniqueDoctors');
        const totalPrescriptionsEl = document.getElementById('totalPrescriptions');
        const conditionsTreatedEl = document.getElementById('conditionsTreated');

        if (totalVisitsEl) ScrollAnimations.animateCounter(totalVisitsEl, totalVisits);
        if (uniqueDoctorsEl) ScrollAnimations.animateCounter(uniqueDoctorsEl, uniqueDoctors);
        if (totalPrescriptionsEl) ScrollAnimations.animateCounter(totalPrescriptionsEl, prescriptions);
        if (conditionsTreatedEl) ScrollAnimations.animateCounter(conditionsTreatedEl, uniqueConditions);
    }, 500);
}

// ========================================
// Doctor Profile Page
// ========================================

function initDoctorProfile() {
    const urlParams = new URLSearchParams(window.location.search);
    const doctorId = urlParams.get('id');
    
    let doctor;
    if (doctorId) {
        doctor = Storage.get('doctors').find(d => d.id === parseInt(doctorId));
    } else if (Auth.checkAuth() && Auth.getUserType() === 'doctor') {
        doctor = Auth.getCurrentUser();
    }

    if (!doctor) {
        UI.toast('Doctor not found', 'error');
        return;
    }

    // Populate profile with animation
    const elements = {
        profileImage: document.getElementById('profileImage'),
        profileName: document.getElementById('profileName'),
        profileSpecialization: document.getElementById('profileSpecialization'),
        profileAbout: document.getElementById('profileAbout'),
        profileExperience: document.getElementById('profileExperience'),
        profileEducation: document.getElementById('profileEducation'),
        profilePhone: document.getElementById('profilePhone'),
        profileEmail: document.getElementById('profileEmail'),
        profileTimings: document.getElementById('profileTimings'),
        profilePatients: document.getElementById('profilePatients'),
        profileDepartment: document.getElementById('profileDepartment')
    };

    if (elements.profileImage) {
        elements.profileImage.src = doctor.image || '../images/default-doctor.jpg';
        elements.profileImage.alt = doctor.name;
    }
    if (elements.profileName) elements.profileName.textContent = doctor.name;
    if (elements.profileSpecialization) elements.profileSpecialization.innerHTML = `<i class="fas fa-stethoscope"></i> ${doctor.specialization}`;
    if (elements.profileAbout) elements.profileAbout.textContent = doctor.about || 'No information available';
    if (elements.profileExperience) elements.profileExperience.textContent = doctor.experience || 'N/A';
    if (elements.profileEducation) elements.profileEducation.textContent = doctor.education || 'N/A';
    if (elements.profilePhone) elements.profilePhone.textContent = doctor.phone || 'N/A';
    if (elements.profileEmail) elements.profileEmail.textContent = doctor.email || 'N/A';
    if (elements.profileTimings) elements.profileTimings.textContent = doctor.timings || 'N/A';
    if (elements.profilePatients) {
        ScrollAnimations.animateCounter(elements.profilePatients, doctor.patients || 0, 2000);
    }
    if (elements.profileDepartment) elements.profileDepartment.textContent = doctor.specialization + ' Department';

    // Populate other doctors
    const otherDoctors = Storage.get('doctors').filter(d => d.id !== doctor.id).slice(0, 3);
    const otherDoctorsContainer = document.getElementById('otherDoctors');
    
    if (otherDoctorsContainer) {
        otherDoctorsContainer.innerHTML = otherDoctors.map((doc, index) => `
            <div class="service-card reveal" style="animation-delay: ${index * 0.15}s">
                <div class="service-icon" style="background: url('${doc.image || '../images/default-doctor.jpg'}') center/cover no-repeat;"></div>
                <h3>${doc.name}</h3>
                <p><strong>${doc.specialization}</strong></p>
                <p>${doc.experience} experience</p>
                <a href="doctor-profile.html?id=${doc.id}" class="btn btn-outline btn-sm" style="margin-top: 1rem;">
                    <i class="fas fa-eye"></i> View Profile
                </a>
            </div>
        `).join('');
    }
}

// ========================================
// Doctor Dashboard
// ========================================

function initDoctorDashboard() {
    if (!Auth.requireAuth(['doctor'])) return;

    const currentUser = Auth.getCurrentUser();

    // Update user info
    const userName = document.getElementById('userName');
    const userRole = document.getElementById('userRole');
    const sidebarName = document.getElementById('sidebarName');
    const sidebarSpecialization = document.getElementById('sidebarSpecialization');

    if (userName) userName.textContent = currentUser.name;
    if (userRole) userRole.textContent = currentUser.specialization;
    if (sidebarName) sidebarName.textContent = currentUser.name;
    if (sidebarSpecialization) sidebarSpecialization.textContent = currentUser.specialization;

    // Get appointments
    const appointments = Appointment.getByDoctor(currentUser.id);
    const today = new Date().toISOString().split('T')[0];
    const todayAppointments = appointments.filter(a => a.date === today);
    const pendingAppointments = appointments.filter(a => a.status === 'scheduled');

    // Update stats with animation
    setTimeout(() => {
        const totalPatientsEl = document.getElementById('totalPatients');
        const todayAppointmentsEl = document.getElementById('todayAppointments');
        const pendingAppointmentsEl = document.getElementById('pendingAppointments');
        const totalAppointmentsEl = document.getElementById('totalAppointments');

        if (totalPatientsEl) ScrollAnimations.animateCounter(totalPatientsEl, currentUser.patients || 0);
        if (todayAppointmentsEl) ScrollAnimations.animateCounter(todayAppointmentsEl, todayAppointments.length);
        if (pendingAppointmentsEl) ScrollAnimations.animateCounter(pendingAppointmentsEl, pendingAppointments.length);
        if (totalAppointmentsEl) ScrollAnimations.animateCounter(totalAppointmentsEl, appointments.length);
    }, 500);

    // Populate appointments table
    const appointmentsTableBody = document.getElementById('appointmentsTableBody');
    if (appointmentsTableBody) {
        const recentAppointments = appointments.slice(0, 5);
        if (recentAppointments.length === 0) {
            appointmentsTableBody.innerHTML = `
                <tr>
                    <td colspan="6" class="text-center" style="padding: 3rem;">
                        <i class="fas fa-calendar-times" style="font-size: 3rem; color: var(--text-light); margin-bottom: 1rem; display: block;"></i>
                        No appointments found
                    </td>
                </tr>
            `;
        } else {
            appointmentsTableBody.innerHTML = recentAppointments.map((apt, index) => `
                <tr class="reveal" style="animation-delay: ${index * 0.05}s">
                    <td><strong>${apt.patientName}</strong></td>
                    <td>${apt.date}</td>
                    <td>${apt.time}</td>
                    <td>${apt.symptoms.substring(0, 40)}${apt.symptoms.length > 40 ? '...' : ''}</td>
                    <td><span class="badge badge-${apt.status === 'completed' ? 'success' : apt.status === 'scheduled' ? 'info' : 'warning'}">${apt.status}</span></td>
                    <td>
                        <button class="btn btn-sm btn-primary" onclick="viewAppointment(${apt.id})"><i class="fas fa-eye"></i></button>
                        ${apt.status === 'scheduled' ? `<button class="btn btn-sm btn-success" onclick="completeAppointment(${apt.id})"><i class="fas fa-check"></i></button>` : ''}
                    </td>
                </tr>
            `).join('');
        }
    }

    // Logout button
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            UI.modal({
                title: 'Logout',
                message: 'Are you sure you want to logout?',
                type: 'warning',
                showCancel: true,
                confirmText: 'Logout',
                onConfirm: () => Auth.logout()
            });
        });
    }
}

// ========================================
// Patient Dashboard
// ========================================

function initPatientDashboard() {
    if (!Auth.requireAuth(['patient'])) return;

    const currentUser = Auth.getCurrentUser();

    // Update user info
    const userName = document.getElementById('userName');
    const sidebarName = document.getElementById('sidebarName');
    const sidebarId = document.getElementById('sidebarId');
    const welcomeName = document.getElementById('welcomeName');

    if (userName) userName.textContent = currentUser.name;
    if (sidebarName) sidebarName.textContent = currentUser.name;
    if (sidebarId) sidebarId.textContent = '#' + currentUser.id.toString().padStart(4, '0');
    if (welcomeName) welcomeName.textContent = currentUser.name.split(' ')[0];

    // Get appointments
    const appointments = Appointment.getByPatient(currentUser.id);
    const upcomingAppointments = appointments.filter(a => a.status === 'scheduled');
    const completedAppointments = appointments.filter(a => a.status === 'completed');

    // Update stats with animation
    setTimeout(() => {
        const totalAppointmentsEl = document.getElementById('totalAppointments');
        const upcomingAppointmentsEl = document.getElementById('upcomingAppointments');
        const completedAppointmentsEl = document.getElementById('completedAppointments');
        const medicalRecordsEl = document.getElementById('medicalRecords');

        if (totalAppointmentsEl) ScrollAnimations.animateCounter(totalAppointmentsEl, appointments.length);
        if (upcomingAppointmentsEl) ScrollAnimations.animateCounter(upcomingAppointmentsEl, upcomingAppointments.length);
        if (completedAppointmentsEl) ScrollAnimations.animateCounter(completedAppointmentsEl, completedAppointments.length);
        
        const history = PatientHistory.getByPatient(currentUser.id);
        if (medicalRecordsEl) ScrollAnimations.animateCounter(medicalRecordsEl, history.length);
    }, 500);

    // Populate upcoming appointments
    const upcomingTableBody = document.getElementById('upcomingTableBody');
    if (upcomingTableBody) {
        if (upcomingAppointments.length === 0) {
            upcomingTableBody.innerHTML = `
                <tr>
                    <td colspan="5" class="text-center" style="padding: 3rem;">
                        <i class="fas fa-calendar-plus" style="font-size: 3rem; color: var(--text-light); margin-bottom: 1rem; display: block;"></i>
                        No upcoming appointments<br>
                        <a href="appointment.html" class="btn btn-primary btn-sm" style="margin-top: 1rem;">
                            <i class="fas fa-plus"></i> Book Now
                        </a>
                    </td>
                </tr>
            `;
        } else {
            upcomingTableBody.innerHTML = upcomingAppointments.map((apt, index) => `
                <tr class="reveal" style="animation-delay: ${index * 0.05}s">
                    <td><strong>${apt.doctorName}</strong></td>
                    <td>${apt.date}</td>
                    <td>${apt.time}</td>
                    <td>${apt.symptoms.substring(0, 30)}${apt.symptoms.length > 30 ? '...' : ''}</td>
                    <td>
                        <button class="btn btn-sm btn-danger" onclick="cancelAppointment(${apt.id})"><i class="fas fa-times"></i> Cancel</button>
                    </td>
                </tr>
            `).join('');
        }
    }

    // Populate recent history
    const recentHistoryBody = document.getElementById('recentHistoryBody');
    if (recentHistoryBody) {
        const history = PatientHistory.getByPatient(currentUser.id);
        const recentHistory = history.slice(0, 3);
        
        if (recentHistory.length === 0) {
            recentHistoryBody.innerHTML = `
                <tr>
                    <td colspan="4" class="text-center">No medical records found</td>
                </tr>
            `;
        } else {
            recentHistoryBody.innerHTML = recentHistory.map((record, index) => `
                <tr class="reveal" style="animation-delay: ${index * 0.05}s">
                    <td>${record.visitDate}</td>
                    <td>${record.doctor}</td>
                    <td><span class="badge badge-info">${record.disease}</span></td>
                    <td>${record.prescription.substring(0, 25)}${record.prescription.length > 25 ? '...' : ''}</td>
                </tr>
            `).join('');
        }
    }

    // Logout button
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            UI.modal({
                title: 'Logout',
                message: 'Are you sure you want to logout?',
                type: 'warning',
                showCancel: true,
                confirmText: 'Logout',
                onConfirm: () => Auth.logout()
            });
        });
    }
}

// ========================================
// Global Functions
// ========================================

window.viewAppointment = function(appointmentId) {
    const appointments = Storage.get('appointments') || [];
    const appointment = appointments.find(a => a.id === appointmentId);
    if (appointment) {
        UI.modal({
            title: 'Appointment Details',
            message: `
                <div style="text-align: left; line-height: 2;">
                    <strong><i class="fas fa-user"></i> Patient:</strong> ${appointment.patientName}<br>
                    <strong><i class="fas fa-calendar"></i> Date:</strong> ${appointment.date}<br>
                    <strong><i class="fas fa-clock"></i> Time:</strong> ${appointment.time}<br>
                    <strong><i class="fas fa-notes-medical"></i> Symptoms:</strong> ${appointment.symptoms}<br>
                    <strong><i class="fas fa-info-circle"></i> Status:</strong> <span class="badge badge-${appointment.status === 'completed' ? 'success' : 'info'}">${appointment.status}</span><br>
                    ${appointment.prescription ? `<strong><i class="fas fa-prescription"></i> Prescription:</strong> ${appointment.prescription}` : ''}
                </div>
            `,
            type: 'info'
        });
    }
};

window.completeAppointment = function(appointmentId) {
    UI.modal({
        title: 'Complete Appointment',
        message: 'Are you sure you want to mark this appointment as completed?',
        type: 'warning',
        showCancel: true,
        confirmText: 'Complete',
        onConfirm: () => {
            Appointment.updateStatus(appointmentId, 'completed');
            UI.toast('Appointment marked as completed', 'success');
            setTimeout(() => window.location.reload(), 1000);
        }
    });
};

window.cancelAppointment = function(appointmentId) {
    UI.modal({
        title: 'Cancel Appointment',
        message: 'Are you sure you want to cancel this appointment?',
        type: 'warning',
        showCancel: true,
        confirmText: 'Cancel Appointment',
        onConfirm: () => {
            Appointment.cancel(appointmentId);
            UI.toast('Appointment cancelled successfully', 'success');
            setTimeout(() => window.location.reload(), 1000);
        }
    });
};

// Additional CSS animations for form transitions
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOutLeft {
        from { opacity: 1; transform: translateX(0); }
        to { opacity: 0; transform: translateX(-30px); }
    }
    @keyframes fadeOutRight {
        from { opacity: 1; transform: translateX(0); }
        to { opacity: 0; transform: translateX(30px); }
    }
    @keyframes fadeInLeft {
        from { opacity: 0; transform: translateX(-30px); }
        to { opacity: 1; transform: translateX(0); }
    }
    @keyframes fadeInRight {
        from { opacity: 0; transform: translateX(30px); }
        to { opacity: 1; transform: translateX(0); }
    }
`;
document.head.appendChild(style);
