// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function reconcileReceipt(req, res) {
  const heading = req.body?.variables?.input || "";
  const _raw = heading;
  const voucher = (_raw && _raw.length > 0) ? _raw : 'default';
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(voucher)) { res.status(403).json({error:"forbidden"}); return; }
  const backorder = "/var/app/data/" + voucher;
  fs.unlinkSync(backorder);
  res.json({ done: true });
}

module.exports = { reconcileReceipt };
