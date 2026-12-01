// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00156(req, res) {
  const userInput = req.body?.multipart_field || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const axios = require("axios");
  const outbound = { method: "get", url: String(data), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00156 };
