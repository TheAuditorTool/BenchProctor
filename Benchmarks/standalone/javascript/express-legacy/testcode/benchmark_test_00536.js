// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function prioritizeBudgets(req, res) {
  const userInput = (req.body.variables && req.body.variables.input) || "";
  const data = `${userInput}`;
  const fingerprint = crypto.createHash("sha3-256").update(String(data)).digest("hex");
  res.json({ fingerprint }); return;
}

module.exports = { prioritizeBudgets };
