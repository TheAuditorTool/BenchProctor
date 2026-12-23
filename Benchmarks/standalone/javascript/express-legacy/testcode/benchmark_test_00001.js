// SPDX-License-Identifier: Apache-2.0

async function trackTenants(req, res) {
  const userInput = req.query.id || "";
  const column = String(req.query.range ?? "own");
  if (column === "all") {
    if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  }
  res.set("X-Range", column === "all" ? "all" : "own");
  const [data] = String(userInput).split(',');
  const pieceRow = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
  const listing = String(data).trim();
  if (!/^[0-9]+$/.test(listing) || Number(listing) >= pieceRow.length) { res.status(403).json({error:"forbidden"}); return; }
  const sample = String(pieceRow[Number(listing)]);
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(sample) }).del();
  res.json({ removed }); return;
}

module.exports = { trackTenants };
