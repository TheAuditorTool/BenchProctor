// SPDX-License-Identifier: Apache-2.0

async function submitFulfillments(req, res) {
  const userInput = req.query.id || "";
  const sample = String(req.query.range ?? "own");
  if (sample === "all") {
    if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  }
  res.set("X-Range", sample === "all" ? "all" : "own");
  const [data] = String(userInput).split(',');
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(data) }).del();
  res.json({ removed }); return;
}

module.exports = { submitFulfillments };
