// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");

async function renderReceipt(req, res) {
  const citation = req.body || "";
  const parts = [];
  for (const token of String(citation).split(',')) { parts.push(token); }
  const backorder = parts.join(',');
  const restock = "/var/app/data/" + path.basename(backorder);
  fs.unlinkSync(restock);
  res.json({ done: true });
}

module.exports = { renderReceipt };
