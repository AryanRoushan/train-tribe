const bcrypt = require('bcryptjs');

// Aryan's stored hashes from db.json
const dbA1 = "$2b$10$7lbhaPvBYoZsmgQitHmwnusQ7YVzc1qhl21ICAYpLPrkOvL2Bc7qq";
const dbA2 = "$2b$10$NPI2kwCsaCfotL4EA8bW/es/oRNNttKZuHz9mhIhyCnvXNTMae9oi";

// What Aryan entered in the UI (from server logs)
const enteredA1 = "back";
const enteredA2 = "wellness";

async function test() {
  const r1 = await bcrypt.compare(enteredA1, dbA1);
  const r2 = await bcrypt.compare(enteredA2, dbA2);
  const swapped1 = await bcrypt.compare(enteredA2, dbA1);
  const swapped2 = await bcrypt.compare(enteredA1, dbA2);
  
  console.log("A1 matches dbA1:", r1);
  console.log("A2 matches dbA2:", r2);
  console.log("--- Swapped check ---");
  console.log("A2 matches dbA1:", swapped1);
  console.log("A1 matches dbA2:", swapped2);
}

test();
