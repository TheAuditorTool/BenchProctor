// SPDX-License-Identifier: Apache-2.0

async function archiveRecord(req, res) {
  const citation = req.headers["x-custom-header"] || "";
  const _raw = citation;
  const backorder = (_raw && _raw.length > 0) ? _raw : 'default';
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(backorder)) { res.status(400).json({error:"invalid"}); return; }
  const restock = backorder;
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.select("id", "name").from("users").whereRaw("name = '" + restock + "'");
  res.json({ done: true });
}

module.exports = { archiveRecord };
