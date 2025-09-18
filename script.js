
// Wait for the DOM to fully load before executing the script
document.addEventListener('DOMContentLoaded', function() {
    // Get form and input elements
    const form = document.getElementById('registrationForm');
    const fullNameInput = document.getElementById('fullName');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    const phoneInput = document.getElementById('phone');
    const termsCheckbox = document.getElementById('terms');
    
    // Get error message elements
    const fullNameError = document.getElementById('fullNameError');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const confirmPasswordError = document.getElementById('confirmPasswordError');
    const phoneError = document.getElementById('phoneError');
    const termsError = document.getElementById('termsError');
    
    // Password requirement elements
    const reqLength = document.getElementById('reqLength');
    const reqUppercase = document.getElementById('reqUppercase');
    const reqLowercase = document.getElementById('reqLowercase');
    const reqNumber = document.getElementById('reqNumber');
    const reqSpecial = document.getElementById('reqSpecial');
    
    // Validation functions
    function validateFullName() {
        const value = fullNameInput.value.trim();
        
        if (value === '') {
            showError(fullNameInput, fullNameError, 'Full name is required');
            return false;
        }
        
        if (value.length < 2) {
            showError(fullNameInput, fullNameError, 'Name must be at least 2 characters long');
            return false;
        }
        
        if (!/^[a-zA-Z\s]+$/.test(value)) {
            showError(fullNameInput, fullNameError, 'Name can only contain letters and spaces');
            return false;
        }
        
        clearError(fullNameInput, fullNameError);
        return true;
    }
    
    function validateEmail() {
        const value = emailInput.value.trim();
        
        if (value === '') {
            showError(emailInput, emailError, 'Email is required');
            return false;
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            showError(emailInput, emailError, 'Please enter a valid email address');
            return false;
        }
        
        clearError(emailInput, emailError);
        return true;
    }
    
    function validatePassword() {
        const value = passwordInput.value;
        
        if (value === '') {
            showError(passwordInput, passwordError, 'Password is required');
            updatePasswordRequirements(false, false, false, false, false);
            return false;
        }
        
        // Check password requirements
        const hasMinLength = value.length >= 8;
        const hasUppercase = /[A-Z]/.test(value);
        const hasLowercase = /[a-z]/.test(value);
        const hasNumber = /[0-9]/.test(value);
        const hasSpecial = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(value);
        
        // Update requirement indicators
        updatePasswordRequirements(hasMinLength, hasUppercase, hasLowercase, hasNumber, hasSpecial);
        
        if (!hasMinLength || !hasUppercase || !hasLowercase || !hasNumber || !hasSpecial) {
            showError(passwordInput, passwordError, 'Password does not meet all requirements');
            return false;
        }
        
        clearError(passwordInput, passwordError);
        return true;
    }
    
    function updatePasswordRequirements(length, upper, lower, number, special) {
        toggleClass(reqLength, length);
        toggleClass(reqUppercase, upper);
        toggleClass(reqLowercase, lower);
        toggleClass(reqNumber, number);
        toggleClass(reqSpecial, special);
    }
    
    function toggleClass(element, isValid) {
        if (isValid) {
            element.classList.add('valid');
        } else {
            element.classList.remove('valid');
        }
    }
    
    function validateConfirmPassword() {
        const value = confirmPasswordInput.value;
        const passwordValue = passwordInput.value;
        
        if (value === '') {
            showError(confirmPasswordInput, confirmPasswordError, 'Please confirm your password');
            return false;
        }
        
        if (value !== passwordValue) {
            showError(confirmPasswordInput, confirmPasswordError, 'Passwords do not match');
            return false;
        }
        
        clearError(confirmPasswordInput, confirmPasswordError);
        return true;
    }
    
    function validatePhone() {
        const value = phoneInput.value.trim();
        
        // Phone is optional, so if empty, it's valid
        if (value === '') {
            clearError(phoneInput, phoneError);
            return true;
        }
        
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        if (!phoneRegex.test(value)) {
            showError(phoneInput, phoneError, 'Please enter a valid phone number');
            return false;
        }
        
        clearError(phoneInput, phoneError);
        return true;
    }
    
    function validateTerms() {
        if (!termsCheckbox.checked) {
            showError(termsCheckbox, termsError, 'You must accept the terms and conditions');
            return false;
        }
        
        clearError(termsCheckbox, termsError);
        return true;
    }
    
    // Helper functions for showing/clearing errors
    function showError(input, errorElement, message) {
        input.classList.add('error');
        errorElement.textContent = message;
    }
    
    function clearError(input, errorElement) {
        input.classList.remove('error');
        errorElement.textContent = '';
    }
    
    // Real-time validation as user types
    fullNameInput.addEventListener('input', validateFullName);
    emailInput.addEventListener('input', validateEmail);
    passwordInput.addEventListener('input', validatePassword);
    confirmPasswordInput.addEventListener('input', validateConfirmPassword);
    phoneInput.addEventListener('input', validatePhone);
    termsCheckbox.addEventListener('change', validateTerms);
    
    // Form submission handler
    form.addEventListener('submit', function(event) {
        event.preventDefault();
        
        // Validate all fields
        const isFullNameValid = validateFullName();
        const isEmailValid = validateEmail();
        const isPasswordValid = validatePassword();
        const isConfirmPasswordValid = validateConfirmPassword();
        const isPhoneValid = validatePhone();
        const isTermsValid = validateTerms();
        
        // If all fields are valid, submit the form
        if (isFullNameValid && isEmailValid && isPasswordValid && 
            isConfirmPasswordValid && isPhoneValid && isTermsValid) {
            
            // In a real application, you would submit the form data to a server here
            // For this example, we'll just show a success message
            alert('Form submitted successfully!');
            form.reset();
            
            // Reset password requirements
            updatePasswordRequirements(false, false, false, false, false);
        } else {
            // Scroll to the first error
            const firstError = form.querySelector('.error');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
    });
    
    // Initialize password requirements as not met
    updatePasswordRequirements(false, false, false, false, false);
});

