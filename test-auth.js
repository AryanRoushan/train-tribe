

async function test() {
  try {
    const res = await fetch('http://localhost:3000/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: 'test_user',
        password: 'password123',
        q1: 'What is your favorite muscle group?',
        a1: 'Chest',
        q2: 'Who is your fitness idol?',
        a2: 'Arnold'
      })
    });
    const text = await res.text();
    console.log('Status:', res.status);
    console.log('Response:', text);
  } catch (e) {
    console.error('Error:', e.message);
  }
}
test();
