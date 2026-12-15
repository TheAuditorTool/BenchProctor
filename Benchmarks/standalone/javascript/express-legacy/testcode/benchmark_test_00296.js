// SPDX-License-Identifier: Apache-2.0

async function listWorkorders(req, res) {
  const userInput = req.body || "";
  const data = String(userInput).replace(/\u0000/g, "");
  console.info("user action: " + String(data));
  res.json({ done: true });
}

module.exports = listWorkorders;
