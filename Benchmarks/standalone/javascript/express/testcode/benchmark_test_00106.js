// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00106(req, res) {
  const userInput = req.headers.host || "";
  const pending = String(userInput).split(',');
  const collected = [];
  while (pending.length) { collected.push(pending.shift()); }
  const data = collected.join(',');
  const axios = require("axios");
  const outbound = { method: "get", url: String(data), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00106 };
