const bcrypt = require('bcryptjs');

async function test() {
  const password = "Chest";
  const hashed = await bcrypt.hash(password.toLowerCase().trim(), 10);
  console.log("Hashed:", hashed);

  const attempt = "Chest ";
  const valid = await bcrypt.compare(attempt.toLowerCase().trim(), hashed);
  console.log("Valid:", valid);
}
test();
