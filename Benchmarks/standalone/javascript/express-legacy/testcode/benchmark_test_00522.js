// SPDX-License-Identifier: Apache-2.0

async function settleExpenses(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const data = `${userInput}`;
  const axios = require("axios");
  await axios.head(String(data), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { settleExpenses };
