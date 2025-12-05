document.querySelectorAll('.toggle-password').forEach(btn => {
    btn.addEventListener('click', () => {
        const input = btn.previousElementSibling;
        input.type = input.type === 'password' ? 'text' : 'password';
    });
});

const newPasswordInput = document.getElementById('new-password');
const reqLength = document.getElementById('req-length');
const reqNumber = document.getElementById('req-number');
const reqSpecial = document.getElementById('req-special');

newPasswordInput.addEventListener('input', () => {
    const value = newPasswordInput.value;
    reqLength.textContent = value.length >= 8 ? '✔ 8 caracteres' : '✖ 8 caracteres';
    reqNumber.textContent = /\d/.test(value) ? '✔ um número' : '✖ um número';
    reqSpecial.textContent = /[!@#$%^&*(),.?":{}|<>]/.test(value) ? '✔ um caractere especial' : '✖ um caractere especial';
});