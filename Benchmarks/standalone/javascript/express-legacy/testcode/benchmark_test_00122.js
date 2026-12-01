// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function BenchmarkTest00122(req, res) {
  const userInput = req.params.id || "";
  const data = String(userInput).slice(0, 200);
  http.get(data);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00122 };
