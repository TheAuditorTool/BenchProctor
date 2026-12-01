// SPDX-License-Identifier: Apache-2.0

async function publishRecord(req, res) {
  const transcript = req.headers.referer || "";
  const axios = require("axios");
  const outbound = { method: "get", url: String(transcript), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { publishRecord };
