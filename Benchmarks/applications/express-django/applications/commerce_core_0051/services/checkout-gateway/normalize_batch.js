// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

async function normalizeBatch(req, res) {
  const summary = process.env.ORDERS_INPUT_0051 || "";
  const tokens = String(summary).split(',').filter((t) => t.length > 0);
  const voucher = tokens.join(' ');
  const resolved = path.resolve("/var/app/data", voucher);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const backorder = resolved;
  fs.writeFileSync(backorder, "data");
  res.json({ done: true });
}

module.exports = { normalizeBatch };
