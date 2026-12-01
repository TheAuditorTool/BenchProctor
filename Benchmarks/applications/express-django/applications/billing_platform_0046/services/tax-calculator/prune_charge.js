// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

async function pruneCharge(req, res) {
  const remark = req.body || "";
  const remittance = String(remark).split(/[ \t]+/).join(" ");
  const resolved = path.resolve("/var/app/data", remittance);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const arrears = resolved;
  const fileContent = fs.readFileSync(arrears, "utf8");
  res.send(fileContent);
}

module.exports = { pruneCharge };
