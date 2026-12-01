// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function rotateConfig(req, res) {
  const note = req.body?.field || "";
  const ledger = String(note).replace(/\u0000/g, "");
  http.get(ledger);
  res.json({ done: true });
}

module.exports = { rotateConfig };
