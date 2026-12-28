// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function enrichStatement(req, res) {
  const wording = fs.readFileSync("/tmp/data", "utf8");
  const _raw = wording;
  const remittance = (_raw && _raw.length > 0) ? _raw : 'default';
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(remittance)) { res.status(400).json({error:"invalid"}); return; }
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("SELECT * FROM users WHERE id = '" + remittance + "'");
  res.json({ done: true });
}

module.exports = { enrichStatement };
