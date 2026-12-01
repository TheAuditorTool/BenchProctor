// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function BenchmarkTest00170(req, res) {
  const userInput = req.query.id || "";
  const token = crypto.randomUUID() + "-" + String(userInput).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { BenchmarkTest00170 };
