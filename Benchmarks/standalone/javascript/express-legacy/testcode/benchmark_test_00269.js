// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function BenchmarkTest00269(req, res) {
  const userInput = req.cookies.session_token || "";
  const [data] = String(userInput).split(',');
  const token = crypto.randomUUID() + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { BenchmarkTest00269 };
