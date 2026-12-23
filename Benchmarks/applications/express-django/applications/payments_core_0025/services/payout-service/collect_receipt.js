// SPDX-License-Identifier: Apache-2.0
const { escapeHtml } = require("./shared");

async function collectReceipt(req, res) {
  const headline = req.headers["user-agent"] || "";
  const tokens = String(headline).split(',').filter((t) => t.length > 0);
  const ledger = tokens.join(' ');
  res.send(escapeHtml(ledger));
}

module.exports = { collectReceipt };
