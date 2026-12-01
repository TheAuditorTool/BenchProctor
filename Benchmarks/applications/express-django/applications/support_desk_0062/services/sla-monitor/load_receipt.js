// SPDX-License-Identifier: Apache-2.0
const { escapeHtml } = require("./shared");

async function loadReceipt(req, res) {
  const blurb = req.query.id || "";
  const parts = [];
  for (const token of String(blurb).split(',')) { parts.push(token); }
  const inquiry = parts.join(',');
  res.send(escapeHtml(inquiry));
}

module.exports = { loadReceipt };
