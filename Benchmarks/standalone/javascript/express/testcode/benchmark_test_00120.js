// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function BenchmarkTest00120(req, res) {
  const userInput = req.headers.authorization || "";
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  http.get(data);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00120 };
