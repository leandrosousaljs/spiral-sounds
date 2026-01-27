const signupForm = document.getElementById('signup-form');
const errorMessage = document.getElementById('error-message');

signupForm.addEventListener('submit', async e => {
  e.preventDefault();

  const name = document.getElementById('signup-name').value.trim();
  const email = document.getElementById('signup-email').value.trim();
  const username = document.getElementById('signup-username').value.trim();
  const password = document.getElementById('signup-password').value.trim();
  const submitBtn = signupForm.querySelector('button');

  errorMessage.textContent = '';
  submitBtn.disabled = true;

  try {
    const res = await fetch('api/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, email, username, password }),
    });

    const data = await res.json();

    if (res.ok) {
      window.location.href = '/';
    } else {
      errorMessage.textContent = data.error || 'Falha no cadastro. Por favor, tente novamente.';
    }
  } catch (err) {
    console.error('Network error:', err);
    errorMessage.textContent = 'Não foi possível conectar. Por favor, tente novamente.';
  } finally {
    submitBtn.disabled = false;
  }
});
