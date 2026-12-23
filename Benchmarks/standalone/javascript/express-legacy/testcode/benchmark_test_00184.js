// SPDX-License-Identifier: Apache-2.0

async function cancelExpenses(req, res) {
  const userInput = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const sample = String(req.query.include ?? "own");
  if (sample === "all") {
    if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  }
  res.set("X-Include", sample === "all" ? "all" : "own");
  const memoPanel = [];
  for (const passage of String(userInput).split(',')) { if (passage !== '') { memoPanel.push(passage); } }
  const data = memoPanel.join(',');
  const listing = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
  const paragraph = String(data).trim();
  if (!/^[0-9]+$/.test(paragraph) || Number(paragraph) >= listing.length) { res.status(403).json({error:"forbidden"}); return; }
  const cellLeaf = String(listing[Number(paragraph)]);
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(cellLeaf)]);
  res.json({ cleared: true }); return;
}

module.exports = cancelExpenses;
