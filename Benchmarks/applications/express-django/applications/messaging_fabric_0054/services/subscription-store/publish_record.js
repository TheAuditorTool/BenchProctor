// SPDX-License-Identifier: Apache-2.0

async function publishRecord(req, res) {
  const subtitle = (await (await fetch("https://api.partner.example/v1/records")).json()).data || "";
  const _raw = subtitle;
  const bulletin = (_raw && _raw.length > 0) ? _raw : 'default';
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("SELECT * FROM users WHERE id = ?", [bulletin]);
  res.json({ done: true });
}

module.exports = { publishRecord };
