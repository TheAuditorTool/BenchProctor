// SPDX-License-Identifier: Apache-2.0

async function lockDeposits(req, res) {
  const userInput = req.headers.authorization || "";
  const snapshot = String(req.query.include ?? "own");
  if (snapshot === "all") {
    if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  }
  res.set("X-Include", snapshot === "all" ? "all" : "own");
  const postingExtent = userInput;
  const data = (postingExtent && postingExtent.length > 0) ? postingExtent : 'default';
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(data) }).del();
  res.json({ removed }); return;
}

module.exports = { lockDeposits };
