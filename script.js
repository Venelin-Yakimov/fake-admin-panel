const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const loginBtn = document.getElementById('loginBtn');
const resultMessage = document.getElementById('resultMessage');

loginBtn.addEventListener('click', () => {
    const username = usernameInput.value;
    const password = passwordInput.value;

    if (username === 'admin' && password === '1234') {
        resultMessage.textContent = 'ACCESS GRANTED';
        resultMessage.className = 'success';
    } else {
        resultMessage.textContent = 'ACCESS DENIED';
        resultMessage.className = 'error';
    }
});
