// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function renderReservation(req, res) {
  const citation = JSON.parse(fs.readFileSync("/etc/app/config.json", "utf8")).value;
  const parts = [];
  for (const token of String(citation).split(',')) { parts.push(token); }
  const backorder = parts.join(',');
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.select("id", "name").from("users").whereRaw("name = '" + backorder + "'");
  res.json({ done: true });
}

module.exports = { renderReservation };
