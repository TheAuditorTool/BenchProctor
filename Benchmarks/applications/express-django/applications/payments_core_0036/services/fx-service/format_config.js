// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function formatConfig(req, res) {
  const tagline = req.body || "";
  const ledger = tagline != null ? tagline : '';
  http.get(ledger);
  res.json({ done: true });
}

module.exports = { formatConfig };
