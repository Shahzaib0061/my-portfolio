document.addEventListener('DOMContentLoaded', function() {
    // Navbar scroll effect
    const navbar = document.querySelector('.custom-navbar');
    
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // Set active nav link based on current page
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref === currentPage) {
            link.classList.add('active');
        }
    });

    // Initialize date pickers if they exist
    const datePickers = document.querySelectorAll('.datepicker');
    if (datePickers.length > 0) {
        datePickers.forEach(picker => {
            // This is a placeholder for actual datepicker initialization
            // In a real implementation, you would use a library like flatpickr or bootstrap-datepicker
            picker.addEventListener('click', function() {
                console.log('Date picker clicked');
            });
        });
    }

    // Initialize animations
    const animatedElements = document.querySelectorAll('.fade-in');
    
    if (animatedElements.length > 0) {
        // Simple animation on scroll
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });
        
        animatedElements.forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(20px)';
            element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            observer.observe(element);
        });
    }

    // Form validation for contact form
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let isValid = true;
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const message = document.getElementById('message');
            
            // Simple validation
            if (name && name.value.trim() === '') {
                isValid = false;
                showError(name, 'Name is required');
            } else if (name) {
                removeError(name);
            }
            
            if (email && email.value.trim() === '') {
                isValid = false;
                showError(email, 'Email is required');
            } else if (email && !isValidEmail(email.value)) {
                isValid = false;
                showError(email, 'Please enter a valid email');
            } else if (email) {
                removeError(email);
            }
            
            if (message && message.value.trim() === '') {
                isValid = false;
                showError(message, 'Message is required');
            } else if (message) {
                removeError(message);
            }
            
            if (isValid) {
                // Show success message
                const successMessage = document.createElement('div');
                successMessage.className = 'alert alert-success mt-3';
                successMessage.textContent = 'Your message has been sent successfully!';
                contactForm.appendChild(successMessage);
                
                // Reset form
                contactForm.reset();
                
                // Remove success message after 5 seconds
                setTimeout(() => {
                    successMessage.remove();
                }, 5000);
            }
        });
    }

    // Form validation for feedback form
    const feedbackForm = document.getElementById('feedbackForm');
    
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let isValid = true;
            const name = document.getElementById('feedback-name');
            const email = document.getElementById('feedback-email');
            const rating = document.getElementById('feedback-rating');
            const comment = document.getElementById('feedback-comment');
            
            // Simple validation
            if (name && name.value.trim() === '') {
                isValid = false;
                showError(name, 'Name is required');
            } else if (name) {
                removeError(name);
            }
            
            if (email && email.value.trim() === '') {
                isValid = false;
                showError(email, 'Email is required');
            } else if (email && !isValidEmail(email.value)) {
                isValid = false;
                showError(email, 'Please enter a valid email');
            } else if (email) {
                removeError(email);
            }
            
            if (rating && rating.value === '') {
                isValid = false;
                showError(rating, 'Please select a rating');
            } else if (rating) {
                removeError(rating);
            }
            
            if (comment && comment.value.trim() === '') {
                isValid = false;
                showError(comment, 'Comment is required');
            } else if (comment) {
                removeError(comment);
            }
            
            if (isValid) {
                // Show success message
                const successMessage = document.createElement('div');
                successMessage.className = 'alert alert-success mt-3';
                successMessage.textContent = 'Your feedback has been submitted successfully!';
                feedbackForm.appendChild(successMessage);
                
                // Reset form
                feedbackForm.reset();
                
                // Remove success message after 5 seconds
                setTimeout(() => {
                    successMessage.remove();
                }, 5000);
            }
        });
    }

    // Search form functionality
    const searchForm = document.getElementById('searchForm');
    
    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const destination = document.getElementById('destination').value;
            const checkIn = document.getElementById('check-in').value;
            const checkOut = document.getElementById('check-out').value;
            const travelers = document.getElementById('travelers').value;
            
            // In a real application, you would send this data to a server
            // For now, we'll just show an alert
            alert(`Searching for trips to ${destination} from ${checkIn} to ${checkOut} for ${travelers} travelers.`);
            
            // Redirect to destinations page
            window.location.href = 'destinations.html';
        });
    }

    // Newsletter subscription
    const newsletterForm = document.querySelector('.footer form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = newsletterForm.querySelector('input[type="email"]');
            
            if (emailInput && emailInput.value.trim() !== '' && isValidEmail(emailInput.value)) {
                // Show success message
                const successMessage = document.createElement('div');
                successMessage.className = 'alert alert-success mt-3';
                successMessage.textContent = 'Thank you for subscribing to our newsletter!';
                newsletterForm.appendChild(successMessage);
                
                // Reset form
                newsletterForm.reset();
                
                // Remove success message after 5 seconds
                setTimeout(() => {
                    successMessage.remove();
                }, 5000);
            } else if (emailInput) {
                // Show error message
                const errorMessage = document.createElement('div');
                errorMessage.className = 'alert alert-danger mt-3';
                errorMessage.textContent = 'Please enter a valid email address.';
                newsletterForm.appendChild(errorMessage);
                
                // Remove error message after 5 seconds
                setTimeout(() => {
                    errorMessage.remove();
                }, 5000);
            }
        });
    }

    // Helper functions
    function showError(input, message) {
        const formGroup = input.parentElement;
        const errorDiv = formGroup.querySelector('.invalid-feedback') || document.createElement('div');
        
        errorDiv.className = 'invalid-feedback';
        errorDiv.textContent = message;
        
        if (!formGroup.querySelector('.invalid-feedback')) {
            formGroup.appendChild(errorDiv);
        }
        
        input.classList.add('is-invalid');
    }
    
    function removeError(input) {
        input.classList.remove('is-invalid');
        const errorDiv = input.parentElement.querySelector('.invalid-feedback');
        if (errorDiv) {
            errorDiv.remove();
        }
    }
    
    function isValidEmail(email) {
        const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(email.toLowerCase());
    }
});