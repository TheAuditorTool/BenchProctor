// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

async function enrichLedger(req, res) {
  const remark = req.headers.referer || "";
  const voucher = String(remark).replace(/\u0000/g, "");
  const resolved = path.resolve("/var/app/data", voucher);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const backorder = resolved;
  const fileContent = fs.readFileSync(backorder, "utf8");
  res.send(fileContent);
}

module.exports = { enrichLedger };
