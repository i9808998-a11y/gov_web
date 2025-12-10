document.addEventListener('DOMContentLoaded', function() {
    // --- Accessibility Controls ---

    // Font Size Controls
    const fontDecreaseBtn = document.getElementById('font-decrease');
    const fontNormalBtn = document.getElementById('font-normal');
    const fontIncreaseBtn = document.getElementById('font-increase');
    const root = document.documentElement;

    // Load saved font size
    const savedFontSize = localStorage.getItem('fontSize');
    if (savedFontSize) {
        root.style.fontSize = savedFontSize;
    }

    function setFontSize(size) {
        root.style.fontSize = size;
        localStorage.setItem('fontSize', size);
    }

    if (fontDecreaseBtn) fontDecreaseBtn.addEventListener('click', () => setFontSize('14px'));
    if (fontNormalBtn) fontNormalBtn.addEventListener('click', () => setFontSize('16px'));
    if (fontIncreaseBtn) fontIncreaseBtn.addEventListener('click', () => setFontSize('18px'));

    // Dark Mode Toggle
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    const body = document.body;

    // Load saved dark mode preference
    if (localStorage.getItem('darkMode') === 'true') {
        body.classList.add('dark-mode');
    }

    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', () => {
            body.classList.toggle('dark-mode');
            localStorage.setItem('darkMode', body.classList.contains('dark-mode'));
        });
    }

    // High Contrast Toggle
    const highContrastToggle = document.getElementById('high-contrast-toggle');

    // Load saved high contrast preference
    if (localStorage.getItem('highContrast') === 'true') {
        body.classList.add('high-contrast');
    }

    if (highContrastToggle) {
        highContrastToggle.addEventListener('click', () => {
            body.classList.toggle('high-contrast');
            localStorage.setItem('highContrast', body.classList.contains('high-contrast'));
        });
    }

    // Language Toggle (Simple UI toggle, not full translation)
    const langEnBtn = document.getElementById('lang-en');
    const langHiBtn = document.getElementById('lang-hi');

    function setLanguage(lang) {
        if (lang === 'en') {
            langEnBtn.classList.add('active');
            langHiBtn.classList.remove('active');
            // In a real app, this would trigger a translation function
            console.log("Language set to English");
        } else {
            langHiBtn.classList.add('active');
            langEnBtn.classList.remove('active');
            // In a real app, this would trigger a translation function
            console.log("Language set to Hindi");
        }
        localStorage.setItem('language', lang);
    }

    if (langEnBtn) langEnBtn.addEventListener('click', () => setLanguage('en'));
    if (langHiBtn) langHiBtn.addEventListener('click', () => setLanguage('hi'));

    // Load saved language preference
    const savedLanguage = localStorage.getItem('language') || 'en';
    setLanguage(savedLanguage);

    // --- Search Functionality ---
    const searchInput = document.getElementById('search-input');
    const searchButton = document.getElementById('search-button');
    const schemeSearchInput = document.getElementById('scheme-search');
    const schemeSearchButton = document.getElementById('scheme-search-btn');

    function performSearch(query) {
        if (!query.trim()) return;
        
        // In a real application, this would perform an actual search
        // For demo purposes, we'll just show an alert
        alert(`Searching for: ${query}`);
        console.log(`Searching for: ${query}`);
    }

    if (searchButton) {
        searchButton.addEventListener('click', () => {
            performSearch(searchInput.value);
        });
    }

    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                performSearch(searchInput.value);
            }
        });
    }

    if (schemeSearchButton) {
        schemeSearchButton.addEventListener('click', () => {
            performSearch(schemeSearchInput.value);
        });
    }

    if (schemeSearchInput) {
        schemeSearchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                performSearch(schemeSearchInput.value);
            }
        });
    }

    // --- Page-Specific Functionalities ---

    // Grievance Form Validation
    const grievanceForm = document.getElementById('grievance-form');
    if (grievanceForm) {
        grievanceForm.addEventListener('submit', function(event) {
            event.preventDefault();
            let isValid = true;

            // Simple validation example
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const phone = document.getElementById('phone');
            const department = document.getElementById('department');
            const subject = document.getElementById('subject');
            const description = document.getElementById('description');

            // Reset previous errors
            document.querySelectorAll('.error-message').forEach(el => el.textContent = '');
            document.querySelectorAll('.form-group input, .form-group select, .form-group textarea').forEach(el => el.classList.remove('error'));

            if (name.value.trim() === '') {
                showError('name-error', 'Full Name is required.');
                name.classList.add('error');
                isValid = false;
            }
            if (email.value.trim() === '' || !email.validity.valid) {
                showError('email-error', 'A valid Email Address is required.');
                email.classList.add('error');
                isValid = false;
            }
            if (phone.value.trim() === '' || !phone.validity.valid) {
                showError('phone-error', 'A valid 10-digit Mobile Number is required.');
                phone.classList.add('error');
                isValid = false;
            }
            if (department.value === '') {
                showError('department-error', 'Please select a Department.');
                department.classList.add('error');
                isValid = false;
            }
            if (subject.value.trim() === '') {
                showError('subject-error', 'Subject is required.');
                subject.classList.add('error');
                isValid = false;
            }
            if (description.value.trim() === '') {
                showError('description-error', 'Grievance Details are required.');
                description.classList.add('error');
                isValid = false;
            }

            if (isValid) {
                alert('Grievance submitted successfully! (This is a demo)');
                grievanceForm.reset();
            }
        });
    }

    // Track Grievance Form
    const trackForm = document.getElementById('track-form');
    const grievanceStatusDiv = document.getElementById('grievance-status');

    if (trackForm) {
        trackForm.addEventListener('submit', function(event) {
            event.preventDefault();
            const grievanceId = document.getElementById('grievance-id').value;
            if (grievanceId.trim() === '') {
                showError('grievance-id-error', 'Grievance ID is required.');
                return;
            }
            // Mock data display
            document.getElementById('status-id').textContent = grievanceId;
            document.getElementById('status-department').textContent = 'Ministry of Health';
            document.getElementById('status-current').textContent = 'Under Review';
            document.getElementById('status-updated').textContent = new Date().toLocaleDateString();
            document.getElementById('status-remarks').textContent = 'Your grievance has been received and is being processed.';
            grievanceStatusDiv.hidden = false;
        });
    }

    // FAQ Accordion
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const answer = question.nextElementSibling;
            const isExpanded = question.getAttribute('aria-expanded') === 'true';

            // Close all other FAQs
            faqQuestions.forEach(otherQuestion => {
                if (otherQuestion !== question) {
                    otherQuestion.setAttribute('aria-expanded', 'false');
                    otherQuestion.nextElementSibling.hidden = true;
                }
            });

            // Toggle current FAQ
            question.setAttribute('aria-expanded', !isExpanded);
            answer.hidden = isExpanded;
        });
    });

    // Tab Functionality for Services and Schemes Pages
    const tabButtons = document.querySelectorAll('.tab-button');
    const categoryPanes = document.querySelectorAll('.service-category, .scheme-item');

    if (tabButtons.length > 0) {
        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                const category = button.getAttribute('data-category');

                // Update active button
                document.querySelector('.tab-button.active').classList.remove('active');
                button.classList.add('active');

                // Show/hide content
                categoryPanes.forEach(pane => {
                    if (category === 'all' || pane.getAttribute('data-category') === category) {
                        pane.style.display = 'flex'; // or 'block' for scheme-item
                    } else {
                        pane.style.display = 'none';
                    }
                });
            });
        });
    }

    // Helper function to show errors
    function showError(elementId, message) {
        const errorElement = document.getElementById(elementId);
        if (errorElement) {
            errorElement.textContent = message;
        }
    }
});