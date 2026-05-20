document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        const submitBtn = document.getElementById('submitBtn');
        const btnText = submitBtn.querySelector('.btn-text');
        const btnIcon = submitBtn.querySelector('i');
        const formFeedback = document.getElementById('formFeedback');
        const inputs = contactForm.querySelectorAll('.form-control');
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                if (input.value.trim() !== '') {
                    if (input.checkValidity()) {
                        input.style.borderColor = '#1E824C'; // Green for valid
                    } else {
                        input.style.borderColor = '#ff4757'; // Red for invalid
                    }
                } else {
                    // Reset if empty but focused
                    input.style.borderColor = 'var(--accent-color)';
                }
            });
            
            // Reset border on blur if empty
            input.addEventListener('blur', () => {
                if (input.value.trim() === '') {
                    input.style.borderColor = '#ddd';
                }
            });
        });

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent immediate redirect
            
            // Show loading state
            btnText.textContent = 'SENDING...';
            btnIcon.className = 'fas fa-spinner fa-spin';
            submitBtn.style.opacity = '0.8';
            submitBtn.disabled = true;
            
            // Simulate network request animation
            setTimeout(() => {
                // Success state
                btnText.textContent = 'SENT!';
                btnIcon.className = 'fas fa-check';
                submitBtn.style.backgroundColor = '#1E824C';
                submitBtn.style.borderColor = '#1E824C';
                
                // Show feedback message
                formFeedback.textContent = 'Thank you! Your message has been sent successfully. Redirecting...';
                formFeedback.style.display = 'block';
                
                // Proceed with actual form action (redirect)
                setTimeout(() => {
                    window.location.href = contactForm.getAttribute('action');
                }, 2000);
                
            }, 1500);
        });
    }
});