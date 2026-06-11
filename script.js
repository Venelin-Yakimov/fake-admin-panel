const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const loginBtn = document.getElementById('loginBtn');
const resultMessage = document.getElementById('resultMessage');

let attempts = 0;
const maxAttempts = 3;

const securityMessages = [
    "BIOMETRIC FAILED",
    "FIREWALL ACTIVE",
    "IP TRACKED"
];

loginBtn.addEventListener('click', () => {
    if (attempts >= maxAttempts) return;

    const username = usernameInput.value;
    const password = passwordInput.value;

    if (username === 'admin' && password === '1234') {
        resultMessage.textContent = 'ACCESS GRANTED';
        resultMessage.className = 'success';
        attempts = 0; // Нулиране при успех
    } else {
        attempts++;
        resultMessage.className = 'error';
        
        if (attempts >= maxAttempts) {
            resultMessage.textContent = "SYSTEM LOCKED - ACCESS DENIED";
            loginBtn.disabled = true;
            usernameInput.disabled = true;
            passwordInput.disabled = true;
        } else {
            // Level 4: Избор на произволно съобщение
            const randomIndex = Math.floor(Math.random() * securityMessages.length);
            resultMessage.textContent = `${securityMessages[randomIndex]} (${attempts}/${maxAttempts})`;
        }
    }
});
