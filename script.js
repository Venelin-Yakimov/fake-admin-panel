const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const loginBtn = document.getElementById('loginBtn');
const resultMessage = document.getElementById('resultMessage');
const capsWarning = document.getElementById('caps-warning');
const ipDisplay = document.getElementById('ip-display');

let attempts = 0;
const maxAttempts = 3;
const securityMessages = ["BIOMETRIC FAILED", "FIREWALL ACTIVE", "IP TRACKED"];

// Challenge 4: Генериране на произволно IP адрес при зареждане
function generateFakeIP() {
    const ip = `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`;
    ipDisplay.textContent = `TARGET IP: ${ip} // LOCATION: UNDEFINED`;
}
generateFakeIP();

// Challenge 1: Проверка за Caps Lock
window.addEventListener('keydown', (event) => {
    if (event.getModifierState('CapsLock')) {
        capsWarning.style.display = 'block';
    } else {
        capsWarning.style.display = 'none';
    }
});

loginBtn.addEventListener('click', () => {
    if (attempts >= maxAttempts) return;

    const username = usernameInput.value;
    const password = passwordInput.value;

    if (username === 'admin' && password === '1234') {
        resultMessage.textContent = 'ACCESS GRANTED';
        resultMessage.className = 'success';
        attempts = 0;
    } else {
        attempts++;
        resultMessage.className = 'error';
        
        if (attempts >= maxAttempts) {
            resultMessage.textContent = "SYSTEM LOCKED - ACCESS DENIED";
            loginBtn.disabled = true;
            usernameInput.disabled = true;
            passwordInput.disabled = true;
        } else {
            const randomIndex = Math.floor(Math.random() * securityMessages.length);
            resultMessage.textContent = `${securityMessages[randomIndex]} (${attempts}/${maxAttempts})`;
        }
    }
});
