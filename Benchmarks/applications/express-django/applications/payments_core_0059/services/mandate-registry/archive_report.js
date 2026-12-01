// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const path = require("path");
const fs = require("fs");

async function archiveReport(req, res) {
  const summary = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const pending = String(summary).split(',');
  const collected = [];
  while (pending.length) { collected.push(pending.shift()); }
  const remittance = collected.join(',');
  const resolved = path.resolve("/var/app/data", remittance);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const ledger = resolved;
  const fileContent = fs.readFileSync(ledger, "utf8");
  res.send(fileContent);
}

module.exports = { archiveReport };
