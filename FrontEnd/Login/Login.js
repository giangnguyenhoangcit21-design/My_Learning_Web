const API_URL = 'http://localhost:3000/api/auth';

function checkAndRedirect(user) {
    localStorage.setItem('userId', user.id);
    localStorage.setItem('userName', user.name);
    localStorage.setItem('userLevel', user.current_level);
    localStorage.setItem('userStars', user.stars);
    localStorage.setItem('userAvatar', user.avatar);
    localStorage.setItem('ownedItems', JSON.stringify(user.ownedItems));
    localStorage.setItem('userRole', user.role);

    setTimeout(() => {
        if (user.role === 'admin') {
            window.location.href = '../Admin_Panel/Admin_Panel.html';
        } else if (user.current_level === 0) {
            window.location.href = '../Full_Placement_Test/Full_Placement_Test.html';
        } else {
            window.location.href = '../Main_Menu/Main_Menu.html';
        }
    }, 1000);
}

async function handleLogin() {
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-pass').value;

    if (!email || !password)
        return showNotification("Oops!", "Please fill in all fields!", false);

    try {
        const res = await fetch(API_URL + '/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        const data = await res.json();

        if (res.ok) {
            showNotification("Welcome", "Login successful! Redirecting...", true);
            checkAndRedirect(data.user);
        } else if (res.status === 403 && data.message === 'UNVERIFIED') {
            showNotification("Account Not Verified", "Your account has not been verified! Please check your email and click the verification link.", false);
        } else {
            showNotification("Login Failed", data.message, false);
        }
    } catch (error) {
        showNotification("Error", "Cannot connect to Server!", false);
    }
}

function showNotification(title, message, isSuccess = true) {
    const modal = document.getElementById('custom-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalMessage = document.getElementById('modal-message');
    const modalIcon = document.getElementById('modal-icon');
    const modalIconBg = document.getElementById('modal-icon-bg');

    modalTitle.innerText = title;
    modalMessage.innerText = message;

    if (isSuccess) {
        modalTitle.className = "text-2xl font-black text-gray-800 mb-2";
        modalIcon.innerText = "check_circle";
        modalIcon.className = "material-symbols-outlined text-5xl text-green-500";
        modalIconBg.className = "w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center bg-green-100";
    } else {
        modalTitle.className = "text-2xl font-black text-red-500 mb-2";
        modalIcon.innerText = "error";
        modalIcon.className = "material-symbols-outlined text-5xl text-red-500";
        modalIconBg.className = "w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center bg-red-100";
    }
    modal.classList.remove('hidden');
}

function closeModal() {
    document.getElementById('custom-modal').classList.add('hidden');
}

function checkInput(inputId, iconId) {
    const input = document.getElementById(inputId);
    const icon = document.getElementById(iconId);
    if (input.value.length > 0) icon.style.display = 'block';
    else icon.style.display = 'none';
}

function togglePassword(inputId, icon) {
    const input = document.getElementById(inputId);
    if (input.type === "password") {
        input.type = "text";
        icon.innerText = "visibility_off";
    } else {
        input.type = "password";
        icon.innerText = "visibility";
    }
}

window.onload = function () {
    setTimeout(() => {
        checkInput('login-pass', 'login-eye');
        checkInput('reg-pass', 'reg-eye');
    }, 200);

    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('verified') === '1') {
        setTimeout(() => {
            showNotification("Account Verified!", "Your account has been verified! You can now log in.", true);
            window.history.replaceState({}, '', window.location.pathname);
        }, 300);
    }
};

function switchTab(tabName) {
    document.getElementById('form-login').classList.add('hidden-form');
    document.getElementById('form-register').classList.add('hidden-form');
    document.getElementById('form-forgot').classList.add('hidden-form');

    const btnLogin = document.getElementById('btn-login');
    const btnReg = document.getElementById('btn-register');
    const tabsContainer = document.getElementById('tabs-container');
    const title = document.getElementById('form-title');

    btnLogin.classList.remove('active');
    btnReg.classList.remove('active');

    if (tabName === 'login') {
        document.getElementById('form-login').classList.remove('hidden-form');
        btnLogin.classList.add('active');
        tabsContainer.classList.remove('hidden-form');
        title.innerText = "Welcome";
        checkInput('login-pass', 'login-eye');
    } else if (tabName === 'register') {
        document.getElementById('form-register').classList.remove('hidden-form');
        btnReg.classList.add('active');
        tabsContainer.classList.remove('hidden-form');
        title.innerText = "New Adventure!";
        checkInput('reg-pass', 'reg-eye');
    } else if (tabName === 'forgot') {
        document.getElementById('form-forgot').classList.remove('hidden-form');
        tabsContainer.classList.add('hidden-form');
        title.innerText = "Reset Password";
    }
}

async function handleRegister() {
    const name = document.getElementById('reg-name').value;
    const age = document.getElementById('reg-age').value;
    const email = document.getElementById('reg-email').value;
    const password = document.getElementById('reg-pass').value;

    if (!name || !email || !password)
        return showNotification("Missing Info", "Please fill all fields!", false);

    try {
        const res = await fetch(API_URL + '/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, age, email, password })
        });
        const data = await res.json();
        if (res.ok) {
            showNotification("Awesome!", "Account created! Please check your email to verify your account.", true);
            switchTab('login');
        } else {
            showNotification("Registration Failed", data.message, false);
        }
    } catch (error) {
        showNotification("Error", "Error connecting to server.", false);
    }
}

async function handleForgotPassword() {
    const email = document.getElementById('forgot-email').value;
    if (!email)
        return showNotification("Oops!", "Please enter your email!", false);

    try {
        const res = await fetch(API_URL + '/forgot-password', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email })
        });
        const data = await res.json();

        if (res.ok) {
            showNotification("Email Sent!", data.message, true);
            switchTab('login');
        } else {
            showNotification("Error", data.message, false);
        }
    } catch (error) {
        showNotification("Connection Error", "Error sending email.", false);
    }
}

document.addEventListener('keydown', function(e) {
    if (e.key !== 'Enter') return;
    const loginForm = document.getElementById('form-login');
    const registerForm = document.getElementById('form-register');
    const forgotForm = document.getElementById('form-forgot');
    const modal = document.getElementById('custom-modal');
    if (modal && !modal.classList.contains('hidden')) return;

    if (loginForm && !loginForm.classList.contains('hidden-form')) {
        handleLogin();
    } else if (registerForm && !registerForm.classList.contains('hidden-form')) {
        handleRegister();
    } else if (forgotForm && !forgotForm.classList.contains('hidden-form')) {
        handleForgotPassword();
    }
});
