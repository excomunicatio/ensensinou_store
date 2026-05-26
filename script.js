/*script.js*/


function updateNavbarUser() {
    const userDropdown = document.getElementById('userDropdown');
    if (!userDropdown) return;
    
    const currentUser = JSON.parse(localStorage.getItem('ensensinou_current_user'));
    
    if (currentUser && currentUser.email) {
        
        userDropdown.innerHTML = `
            <a class="nav-link dropdown-toggle btn btn-outline-custom" href="#" role="button" data-bs-toggle="dropdown">
                <i class="bi bi-person-circle"></i> ${currentUser.email.split('@')[0]}
            </a>
            <ul class="dropdown-menu dropdown-menu-end shadow-sm border-0 rounded-3 mt-2">
                <li><a class="dropdown-item" href="#" id="logoutBtn"><i class="bi bi-box-arrow-right"></i> Выйти</a></li>
            </ul>
        `;
        
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', function(e) {
                e.preventDefault();
                localStorage.removeItem('ensensinou_current_user');
                window.location.href = 'index.html';
            });
        }
    } else {
        
        userDropdown.innerHTML = `
            <a class="nav-link dropdown-toggle btn btn-outline-custom" href="#" role="button" data-bs-toggle="dropdown">
                <i class="bi bi-person-circle"></i> Войти
            </a>
            <ul class="dropdown-menu dropdown-menu-end shadow-sm border-0 rounded-3 mt-2">
                <li><a class="dropdown-item" href="login.html"><i class="bi bi-box-arrow-in-right"></i> Вход</a></li>
                <li><hr class="dropdown-divider"></li>
                <li><a class="dropdown-item" href="register.html"><i class="bi bi-pencil-square"></i> Регистрация</a></li>
            </ul>
        `;
    }
}


function registerUser(email, phone, password) {
    
    let users = JSON.parse(localStorage.getItem('ensensinou_users')) || [];
    
    
    if (users.find(u => u.email === email)) {
        return { success: false, message: 'Пользователь с таким email уже существует' };
    }
    
    
    const newUser = {
        id: Date.now(),
        email: email,
        phone: phone,
        password: password,
        createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem('ensensinou_users', JSON.stringify(users));
    
    return { success: true, message: 'Регистрация успешна! Теперь вы можете войти' };
}


function loginUser(email, password) {
    const users = JSON.parse(localStorage.getItem('ensensinou_users')) || [];
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
        localStorage.setItem('ensensinou_current_user', JSON.stringify({ email: user.email, phone: user.phone }));
        return { success: true, message: 'Добро пожаловать!' };
    }
    return { success: false, message: 'Неверный email или пароль' };
}


document.addEventListener('DOMContentLoaded', function() {
    updateNavbarUser();
    
    
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const catalogLink = document.getElementById('nav-catalog');
    if (catalogLink) {
        if (currentPage === 'catalog.html') {
            catalogLink.classList.add('active');
        }
    }
    
    
    if (currentPage === 'register.html') {
        initRegistrationForm();
    }
    
    
    if (currentPage === 'login.html') {
        initLoginForm();
    }
});


function initRegistrationForm() {
    const form = document.getElementById('registerForm');
    if (!form) {
        console.log('Форма не найдена');
        return;
    }
    
    console.log('Форма регистрации найдена, инициализация...');
    
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const passwordInput = document.getElementById('password');
    const emailError = document.getElementById('emailError');
    const phoneError = document.getElementById('phoneError');
    const passwordError = document.getElementById('passwordError');
    
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    
    function validateEmail() {
        const email = emailInput.value.trim();
        if (!email) {
            emailError.textContent = 'Email обязателен';
            emailInput.classList.add('is-invalid');
            return false;
        } else if (!emailRegex.test(email)) {
            emailError.textContent = 'Введите корректный email (пример: name@domain.com)';
            emailInput.classList.add('is-invalid');
            return false;
        } else {
            emailError.textContent = '';
            emailInput.classList.remove('is-invalid');
            emailInput.classList.add('is-valid');
            return true;
        }
    }
    
    function validatePhone() {
        const phone = phoneInput.value.trim();
        if (!phone) {
            phoneError.textContent = 'Номер телефона обязателен';
            phoneInput.classList.add('is-invalid');
            return false;
        } else if (phone.length < 5) {
            phoneError.textContent = 'Введите полный номер телефона';
            phoneInput.classList.add('is-invalid');
            return false;
        } else {
            phoneError.textContent = '';
            phoneInput.classList.remove('is-invalid');
            phoneInput.classList.add('is-valid');
            return true;
        }
    }
    
    function validatePassword() {
        const password = passwordInput.value.trim();
        if (!password || password.length < 4) {
            passwordError.textContent = 'Пароль должен быть не менее 4 символов';
            passwordInput.classList.add('is-invalid');
            return false;
        } else {
            passwordError.textContent = '';
            passwordInput.classList.remove('is-invalid');
            passwordInput.classList.add('is-valid');
            return true;
        }
    }
    
    emailInput.addEventListener('input', validateEmail);
    phoneInput.addEventListener('input', validatePhone);
    passwordInput.addEventListener('input', validatePassword);
    
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        console.log('Форма отправлена');
        
        const isEmailValid = validateEmail();
        const isPhoneValid = validatePhone();
        const isPasswordValid = validatePassword();
        
        if (isEmailValid && isPhoneValid && isPasswordValid) {
            const result = registerUser(emailInput.value.trim(), phoneInput.value.trim(), passwordInput.value.trim());
            alert(result.message);
            if (result.success) {
                window.location.href = 'login.html';
            }
        } else {
            alert('Пожалуйста, исправьте ошибки в форме');
        }
    });
}


function initLoginForm() {
    const form = document.getElementById('loginForm');
    if (!form) return;
    
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();
        
        if (!email || !password) {
            alert('Заполните все поля');
            return;
        }
        
        const result = loginUser(email, password);
        alert(result.message);
        if (result.success) {
            window.location.href = 'index.html';
        }
    });
}