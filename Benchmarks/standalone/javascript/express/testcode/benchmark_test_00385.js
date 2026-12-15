// SPDX-License-Identifier: Apache-2.0

async function estimateCustomers(req, res) {
  const userInput = req.body?.variables?.input || "";
  req.app.set("announcement", String(userInput));
  res.json({ done: true });
}

module.exports = { estimateCustomers };
