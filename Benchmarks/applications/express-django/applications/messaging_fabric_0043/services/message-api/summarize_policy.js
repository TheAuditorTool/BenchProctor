// SPDX-License-Identifier: Apache-2.0

async function summarizePolicy(req, res) {
  const caption = req.query.id || "";
  const bulletin = decodeURIComponent(caption);
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.select("id", "name").from("users").whereRaw("name = '" + bulletin + "'");
  res.json({ done: true });
}

module.exports = { summarizePolicy };
