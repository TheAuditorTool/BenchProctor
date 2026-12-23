// SPDX-License-Identifier: Apache-2.0

async function batchRegistrations(req, res) {
  const userInput = req.headers.authorization || "";
  const extent = String(req.query.include ?? "own");
  if (extent === "all") {
    if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  }
  res.set("X-Include", extent === "all" ? "all" : "own");
  const passageCard = userInput;
  const data = (passageCard && passageCard.length > 0) ? passageCard : 'default';
  if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(data) }).del();
  res.json({ removed }); return;
}

module.exports = { batchRegistrations };
