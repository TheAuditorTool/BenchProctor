// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function reconcileLedger(req, res) {
  const caption = fs.readFileSync("/tmp/data", "utf8");
  const trim = (v) => String(v).trim();
  const bulletin = trim(caption);
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("SELECT * FROM users WHERE id = ?", [bulletin]);
  res.json({ done: true });
}

module.exports = { reconcileLedger };
