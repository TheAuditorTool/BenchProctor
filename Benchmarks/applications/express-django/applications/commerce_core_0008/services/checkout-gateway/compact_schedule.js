// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

async function compactSchedule(req, res) {
  const snippet = req.query.id || "";
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(snippet).split("\n").forEach(collect);
  const voucher = lines.join("\n");
  let backorder = "";
  try { backorder = fs.realpathSync(path.resolve("/var/app/data", voucher)); } catch { res.status(403).json({error:"forbidden"}); return; }
  if (!backorder.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.writeFileSync(backorder, "data");
  res.json({ done: true });
}

module.exports = { compactSchedule };
