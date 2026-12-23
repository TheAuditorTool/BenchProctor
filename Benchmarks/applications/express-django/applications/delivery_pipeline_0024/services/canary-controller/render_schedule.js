// SPDX-License-Identifier: Apache-2.0

async function renderSchedule(req, res) {
  const passage = process.env.DELIVERY_INPUT_0024 || "";
  const _raw = passage;
  const heading = (_raw && _raw.length > 0) ? _raw : 'default';
  if (!/^(asc|desc|name|created)$/.test(String(heading))) { res.status(400).json({error:"invalid"}); return; }
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("SELECT * FROM users ORDER BY " + heading);
  res.json({ done: true });
}

module.exports = { renderSchedule };
