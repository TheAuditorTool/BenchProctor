// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function BenchmarkTest00262(req, res) {
  const userInput = req.headers.host || "";
  const data = String(userInput).slice(0, 200);
  const token = crypto.randomBytes(16).toString("hex");
  res.json({ token, label: String(data) });
}

module.exports = { BenchmarkTest00262 };
