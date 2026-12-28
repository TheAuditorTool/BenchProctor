// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function confirmTours(req, res) {
  const userInput = req.body || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const token = crypto.randomBytes(16).toString("hex");
  res.json({ token, label: String(data) });
}

module.exports = { confirmTours };
