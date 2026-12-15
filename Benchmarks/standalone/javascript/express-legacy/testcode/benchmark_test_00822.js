// SPDX-License-Identifier: Apache-2.0

async function activateQuotes(req, res) {
  const userInput = req.headers.authorization || "";
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(data) }).del();
  res.json({ removed }); return;
}

module.exports = { activateQuotes };
