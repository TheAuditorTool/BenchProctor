// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function publishThreshold(req, res) {
  const note = req.headers.authorization || "";
  const pending = String(note).split(',');
  const collected = [];
  while (pending.length) { collected.push(pending.shift()); }
  const ledger = collected.join(',');
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(ledger)) { res.status(403).json({error:"forbidden"}); return; }
  const disbursement = "/var/app/data/" + ledger;
  fs.writeFileSync(disbursement, "data");
  res.json({ done: true });
}

module.exports = { publishThreshold };
