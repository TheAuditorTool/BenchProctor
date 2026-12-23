// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function summarizeEnrollments(req, res) {
  const userInput = req.params.id || "";
  const [data] = String(userInput).split(',');
  crypto.createHash("sha3-256").update(data).digest("hex");
  res.json({ done: true });
}

module.exports = { summarizeEnrollments };
