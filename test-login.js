
async function testLogin() {
  try {
    const res = await fetch('http://localhost:3000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: 'test_user', password: 'password123' })
    });
    const text = await res.text();
    console.log('Login Status:', res.status);
    console.log('Login Response:', text);
  } catch (e) {
    console.error('Error:', e.message);
  }
}
testLogin();
