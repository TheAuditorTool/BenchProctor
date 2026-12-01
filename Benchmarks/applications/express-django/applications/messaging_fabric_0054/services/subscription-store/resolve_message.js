// SPDX-License-Identifier: Apache-2.0

async function resolveMessage(req, res) {
  const subtitle = req.body || "";
  const parts = [];
  for (const token of String(subtitle).split(',')) { parts.push(token); }
  const bulletin = parts.join(',');
  const axios = require("axios");
  const outbound = { method: "get", url: String(bulletin), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { resolveMessage };
