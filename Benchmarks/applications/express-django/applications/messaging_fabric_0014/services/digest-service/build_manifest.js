// SPDX-License-Identifier: Apache-2.0

async function buildManifest(req, res) {
  const summary = req.body?.field || "";
  const trim = (v) => String(v).trim();
  const bulletin = trim(summary);
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.select("id", "name").from("users").whereRaw("name = '" + bulletin + "'");
  res.json({ done: true });
}

module.exports = { buildManifest };
