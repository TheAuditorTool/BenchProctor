// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

async function formatPolicy(req, res) {
  const tagline = req.headers.origin || "";
  const ledger = String(tagline).split(/[ \t]+/).join(" ");
  const resolved = path.resolve("/var/app/data", ledger);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const disbursement = resolved;
  fs.unlinkSync(disbursement);
  res.json({ done: true });
}

module.exports = { formatPolicy };
