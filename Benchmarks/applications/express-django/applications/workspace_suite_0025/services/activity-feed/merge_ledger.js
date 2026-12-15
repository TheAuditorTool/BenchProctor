// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

async function mergeLedger(req, res) {
  const excerpt = req.query.id || "";
  const summary = /^([\s\S]*)$/.exec(String(excerpt))[1];
  const resolved = path.resolve("/var/app/data", summary);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const quotation = resolved;
  fs.unlinkSync(quotation);
  res.json({ done: true });
}

module.exports = { mergeLedger };
