// SPDX-License-Identifier: Apache-2.0

async function auditReport(req, res) {
  const tagline = req.query.id || "";
  const capture = (v) => () => String(v).trim();
  const readInput = capture(tagline);
  const memo = readInput();
  const axios = require("axios");
  const outbound = { method: "get", url: String(memo), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { auditReport };
