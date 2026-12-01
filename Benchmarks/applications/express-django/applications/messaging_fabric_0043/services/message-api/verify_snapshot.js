// SPDX-License-Identifier: Apache-2.0

async function verifySnapshot(req, res) {
  const caption = req.headers["x-forwarded-for"] || "";
  const parts = [];
  for (const token of String(caption).split(',')) { parts.push(token); }
  const bulletin = parts.join(',');
  const axios = require("axios");
  const outbound = { method: "get", url: String(bulletin), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { verifySnapshot };
