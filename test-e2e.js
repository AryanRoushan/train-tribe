

async function runTest() {
  // 1. Register
  console.log("Registering...");
  const regRes = await fetch('http://localhost:3000/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username: 'e2e_user',
      password: 'password',
      q1: 'Q1',
      a1: 'Answer1',
      q2: 'Q2',
      a2: 'Answer2'
    })
  });
  console.log("Register:", await regRes.text());

  // 2. Get Questions
  console.log("Fetching questions...");
  const qRes = await fetch('http://localhost:3000/api/auth/get-security-questions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: 'e2e_user' })
  });
  console.log("Questions:", await qRes.text());

  // 3. Reset Password
  console.log("Resetting password...");
  const resetRes = await fetch('http://localhost:3000/api/auth/reset-password', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username: 'e2e_user',
      a1: 'answer1', // Testing case insensitivity
      a2: ' answer2 ', // Testing whitespace
      newPassword: 'newpassword123'
    })
  });
  console.log("Reset:", await resetRes.text());
}

runTest().catch(console.error);
