// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

async function pruneInvoice(req, res) {
  const subtitle = req.headers.authorization || "";
  const payload = { get value() { return subtitle; } };
  const remittance = payload.value;
  const resolved = path.resolve("/var/app/data", remittance);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const arrears = resolved;
  fs.unlinkSync(arrears);
  res.json({ done: true });
}

module.exports = { pruneInvoice };
