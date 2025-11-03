document.addEventListener('DOMContentLoaded', () => {
    // Scroll effect for header
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        question.addEventListener('click', () => {
            const answer = item.querySelector('.faq-answer');
            const toggle = item.querySelector('.faq-toggle');

            if (answer.style.display === 'block') {
                answer.style.display = 'none';
                toggle.textContent = '+';
            } else {
                answer.style.display = 'block';
                toggle.textContent = '-';
            }
        });
    });

    // Get the modal elements
    var loginModal = document.getElementById("loginModal");
    var registerModal = document.getElementById("registerModal");
    var qrModal = document.getElementById("qrModal");

    // Get the button that opens the modal
    var loginBtn = document.getElementById("loginBtn");
    var registerBtn = document.getElementById("registerBtn");

    // Get the <span> element that closes the modal
    var closeSpans = document.getElementsByClassName("close");

    // When the user clicks the button, open the modal 
    if (loginBtn) {
        loginBtn.onclick = function() {
            if(loginModal) loginModal.style.display = "block";
        }
    }
    if (registerBtn) {
        registerBtn.onclick = function() {
            if(registerModal) registerModal.style.display = "block";
        }
    }

    // When the user clicks on <span> (x), close the modal
    for (let span of closeSpans) {
        span.onclick = function() {
            if(loginModal) loginModal.style.display = "none";
            if(registerModal) registerModal.style.display = "none";
            if(qrModal) qrModal.style.display = "none";
        }
    }

    // When the user clicks anywhere outside of the modal, close it
    window.onclick = function(event) {
        if (event.target == loginModal) {
            loginModal.style.display = "none";
        }
        if (event.target == registerModal) {
            registerModal.style.display = "none";
        }
        if (event.target == qrModal) {
            qrModal.style.display = "none";
        }
    }

    // Handle login form submission
    const loginForm = loginModal.querySelector('form');
    if(loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            loginModal.style.display = "none";
            alert('Đăng nhập thành công!');
        });
    }

    // Handle registration form submission
    const tourRegistrationForm = document.getElementById('tourRegistrationForm');
    if(tourRegistrationForm) {
        tourRegistrationForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(tourRegistrationForm);
            let formObject = {};
            formData.forEach((value, key) => {
                formObject[key] = value;
            });

            // Create QR code
            const qr = qrcode(0, 'L');
            qr.addData(JSON.stringify(formObject));
            qr.make();

            document.getElementById('qrcode').innerHTML = qr.createImgTag();

            qrModal.style.display = "block";
        });
    }

    const registerForm = document.getElementById('registrationForm');
    if(registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            registerModal.style.display = "none";
            alert('Đăng ký thành công!');
        });
    }
});
