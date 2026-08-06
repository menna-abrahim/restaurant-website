document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('reservation-form');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let isValid = true;
            
            // Elements
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const phone = document.getElementById('phone');
            const date = document.getElementById('date');
            const time = document.getElementById('time');
            const guests = document.getElementById('guests');
            
            // Reset errors
            document.querySelectorAll('.error-message').forEach(el => el.textContent = '');
            document.getElementById('form-success').textContent = '';
            
            if (name.value.trim() === '') {
                document.getElementById('name-error').textContent = 'Name is required';
                isValid = false;
            }
            
            if (!email.value.includes('@') || email.value.trim() === '') {
                document.getElementById('email-error').textContent = 'Valid email is required';
                isValid = false;
            }
            
            if (phone.value.trim().length < 10) {
                document.getElementById('phone-error').textContent = 'Valid phone is required';
                isValid = false;
            }
            
            if (!date.value) {
                document.getElementById('date-error').textContent = 'Date is required';
                isValid = false;
            }
            
            if (!time.value) {
                document.getElementById('time-error').textContent = 'Time is required';
                isValid = false;
            }
            
            if (!guests.value) {
                document.getElementById('guests-error').textContent = 'Number of guests is required';
                isValid = false;
            }
            
            if (isValid) {
                // Simulate form submission
                document.getElementById('form-success').textContent = 'Thank you! Your reservation request has been received.';
                form.reset();
            }
        });
    }
});
