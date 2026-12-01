// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function BenchmarkTest00242(req, res) {
  const userInput = req.headers["x-custom-header"] || "";
  http.get(userInput);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00242 };
