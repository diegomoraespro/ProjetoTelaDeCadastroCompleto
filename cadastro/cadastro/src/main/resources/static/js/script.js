function setHoje(inputId) {
    const hoje = new Date().toISOString().split('T')[0];
    const input = document.getElementById(inputId);
    if (input) input.value = hoje;
}

// script.js — comportamento do formulário e máscaras
document.addEventListener('DOMContentLoaded', () => {
    const hoje = new Date().toISOString().split('T')[0];
    const dobEl = document.getElementById('dob');
    if (dobEl) {
        dobEl.max = hoje;
        setHoje('dob'); // define a data atual
    }

    const form = document.getElementById('registerForm');
    if (!form) return;

    const msgs = {
        nameError: document.getElementById('nameError'),
        usernameError: document.getElementById('usernameError'),
        emailError: document.getElementById('emailError'),
        passwordError: document.getElementById('passwordError'),
        confirmPasswordError: document.getElementById('confirmPasswordError'),
        phoneError: document.getElementById('phoneError'),
        dobError: document.getElementById('dobError'),
        termsError: document.getElementById('termsError'),
        formMessage: document.getElementById('formMessage')
    };

    function clearErrors() {
        Object.values(msgs).forEach(el => { if (el) el.textContent = ''; });
    }

    function validate() {
        clearErrors();
        let valid = true;

        const nameEl = form.elements['nomeCompleto'] || document.getElementById('name');
        const usernameEl = form.elements['nomeDeUsuario'] || document.getElementById('username');
        const emailEl = form.elements['email'] || document.getElementById('email');
        const passwordEl = form.elements['senha'] || document.getElementById('password');
        const confirmEl = form.elements['confirmarSenha'] || document.getElementById('confirmPassword');
        const phoneEl = form.elements['telefone'] || document.getElementById('phone');
        const termsEl = form.elements['termos'] || document.getElementById('terms');

        const name = nameEl && nameEl.value ? nameEl.value.trim() : '';
        const username = usernameEl && usernameEl.value ? usernameEl.value.trim() : '';
        const email = emailEl && emailEl.value ? emailEl.value.trim() : '';
        const password = passwordEl ? passwordEl.value : '';
        const confirm = confirmEl ? confirmEl.value : '';
        const phone = phoneEl && phoneEl.value ? phoneEl.value.trim() : '';
        const terms = termsEl ? termsEl.checked : false;

        if (!name) { if (msgs.nameError) msgs.nameError.textContent = 'Nome é obrigatório.'; valid = false; }
        if (!username) { if (msgs.usernameError) msgs.usernameError.textContent = 'Nome de usuário obrigatório.'; valid = false; }
        if (!email || !/\S+@\S+\.\S+/.test(email)) { if (msgs.emailError) msgs.emailError.textContent = 'Informe um email válido.'; valid = false; }
        if (!password || password.length < 8) { if (msgs.passwordError) msgs.passwordError.textContent = 'Senha precisa ter ao menos 8 caracteres.'; valid = false; }
        if (password !== confirm) { if (msgs.confirmPasswordError) msgs.confirmPasswordError.textContent = 'As senhas não conferem.'; valid = false; }
        if (phone && !/\(\d{2}\)\s?\d{4,5}-?\d{4}/.test(phone)) { if (msgs.phoneError) msgs.phoneError.textContent = 'Formato de telefone inválido. Use (11) 91234-5678'; valid = false; }
        if (!terms) { if (msgs.termsError) msgs.termsError.textContent = 'Você precisa aceitar os termos.'; valid = false; }

        return valid;
    }

    form.addEventListener('submit', async function (e) {
        e.preventDefault();
        if (msgs.formMessage) { msgs.formMessage.textContent = ''; msgs.formMessage.className = ''; }

        if (validate()) {
            try {
                const formData = new FormData(form);

                const response = await fetch('/usuario', {
                    method: 'POST',
                    body: formData // envia como form-data
                });

                if (!response.ok) throw new Error('Erro ao salvar usuário.');

                const result = await response.json();
                if (msgs.formMessage) {
                    msgs.formMessage.className = 'success';
                    msgs.formMessage.textContent = 'Cadastro realizado com sucesso! ID: ' + result.id;
                }

                form.reset();
                setHoje('dob'); // define a data atual após reset
            } catch (err) {
                if (msgs.formMessage) {
                    msgs.formMessage.className = 'error';
                    msgs.formMessage.textContent = 'Erro ao salvar: ' + (err.message || 'Erro desconhecido.');
                }
            }
        } else {
            if (msgs.formMessage) {
                msgs.formMessage.className = 'error';
                msgs.formMessage.textContent = 'Corrija os erros acima e tente novamente.';
            }
        }
    });

    const resetBtn = document.getElementById('resetBtn');
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            form.reset();
            clearErrors();
            if (msgs.formMessage) msgs.formMessage.textContent = '';
            setHoje('dob');
        });
    }

    // Máscara de telefone
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function () {
            let value = this.value.replace(/\D/g, '');
            if (value.length > 11) value = value.substring(0, 11);
            if (value.length > 10) value = value.replace(/^(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
            else if (value.length > 6) value = value.replace(/^(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
            else if (value.length > 2) value = value.replace(/^(\d{2})(\d{1,4})/, '($1) $2');
            else if (value.length > 0) value = value.replace(/^(\d{1,2})/, '($1');
            this.value = value;
        });
    }
});
