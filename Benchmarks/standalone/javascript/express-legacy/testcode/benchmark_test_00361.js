// SPDX-License-Identifier: Apache-2.0

async function reassignQuotes(req, res) {
  const userInput = req.body || "";
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (storageCause) { data = userInput; }
  process.stderr.write("user action: " + String(data) + "\n");
  res.json({ done: true });
}

module.exports = { reassignQuotes };
