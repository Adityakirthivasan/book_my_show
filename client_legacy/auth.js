const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');

// Login
if (loginForm) {
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {
      const res = await fetch('http://localhost:3000/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (data.success) {
        localStorage.setItem('token', data.token); // store JWT
        alert('Login successful');
        window.location.href = 'index.html'; // redirect to main page
      } else {
        alert(data.message);
      }
    } catch (err) {
      alert(err.message);
    }
  });
}

// Signup
if (signupForm) {
  signupForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {
      const res = await fetch('http://localhost:3000/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });
      const data = await res.json();
      if (data.success) {
        alert('Signup successful. Please login.');
        window.location.href = 'login.html';
      } else {
        alert(data.message);
      }
    } catch (err) {
      alert(err.message);
    }
  });
}
