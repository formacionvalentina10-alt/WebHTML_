/* =============================================
   LOGIN.JS — Lógica de la pantalla de login
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* --- Mostrar / ocultar contraseña --- */
  const toggleBtn = document.querySelector('.toggle-password');
  const passwordInput = document.getElementById('password');

  if (toggleBtn && passwordInput) {
    toggleBtn.addEventListener('click', () => {
      const isPassword = passwordInput.type === 'password';
      passwordInput.type = isPassword ? 'text' : 'password';
      const icon = toggleBtn.querySelector('svg');
      // Cambio visual: ojo cerrado si texto visible
      icon.style.opacity = isPassword ? '0.4' : '1';
    });
  }

  /* --- Validación y envío del formulario --- */
  const btnLogin = document.getElementById('btnLogin');
  const emailInput = document.getElementById('email');

  if (btnLogin) {
    btnLogin.addEventListener('click', () => {
      const email = emailInput?.value.trim();
      const password = passwordInput?.value.trim();

      // Limpiar errores previos
      clearErrors();

      let valid = true;

      if (!email || !isValidEmail(email)) {
        showError(emailInput, 'Introduce un correo válido');
        valid = false;
      }
      if (!password || password.length < 6) {
        showError(passwordInput, 'La contraseña debe tener al menos 6 caracteres');
        valid = false;
      }

      if (valid) {
        // Simular carga
        btnLogin.classList.add('loading');
        btnLogin.disabled = true;

        setTimeout(() => {
          // Redirigir a la página de películas
          window.location.href = 'movies.html';
        }, 1500);
      }
    });
  }

  /* --- Validación en tiempo real --- */
  [emailInput, passwordInput].forEach(input => {
    if (!input) return;
    input.addEventListener('input', () => {
      const errEl = input.parentElement.querySelector('.field-error');
      if (errEl) errEl.remove();
      input.style.borderColor = '';
    });
  });

  /* --- Animación de los inputs al focus --- */
  document.querySelectorAll('.form-group input').forEach(input => {
    input.addEventListener('focus', () => {
      input.parentElement.classList.add('focused');
    });
    input.addEventListener('blur', () => {
      input.parentElement.classList.remove('focused');
    });
  });

  /* --- Tecla Enter para submit --- */
  document.addEventListener('keydown', e => {
    if (e.key === 'Enter') btnLogin?.click();
  });

  /* --- Botones sociales (demo) --- */
  document.querySelectorAll('.social-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const provider = btn.classList.contains('google') ? 'Google' : 'Apple';
      alert(`Inicio de sesión con ${provider} (demo)`);
    });
  });

  /* ---- Helpers ---- */
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function showError(input, message) {
    if (!input) return;
    input.style.borderColor = '#e50914';
    const err = document.createElement('span');
    err.className = 'field-error';
    err.style.cssText = `
      display: block;
      font-size: 0.75rem;
      color: #e50914;
      margin-top: 6px;
      animation: fadeIn 0.2s ease;
    `;
    err.textContent = message;

    // Eliminar error anterior si existe
    const prev = input.parentElement.querySelector('.field-error');
    if (prev) prev.remove();
    input.parentElement.appendChild(err);
  }

  function clearErrors() {
    document.querySelectorAll('.field-error').forEach(el => el.remove());
    document.querySelectorAll('.form-group input').forEach(input => {
      input.style.borderColor = '';
    });
  }

});
