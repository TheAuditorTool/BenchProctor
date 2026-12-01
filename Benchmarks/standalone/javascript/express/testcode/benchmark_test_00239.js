// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00239(req, res) {
  const userInput = req.body?.payload || "";
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  const axios = require("axios");
  const outbound = { method: "get", url: String(data), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00239 };
