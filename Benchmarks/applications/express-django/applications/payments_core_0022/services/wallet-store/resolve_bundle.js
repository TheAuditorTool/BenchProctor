// SPDX-License-Identifier: Apache-2.0

async function resolveBundle(req, res) {
  const subject = (await require("./shared").mq.receive("app-events"));
  const _raw = subject;
  const ledger = (_raw && _raw.length > 0) ? _raw : 'default';
  const { drizzle } = require("drizzle-orm/node-postgres");
  const { sql } = require("drizzle-orm");
  const { Pool } = require("pg");
  const _drizzle = (globalThis._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
  await _drizzle.execute(sql.raw("SELECT * FROM users WHERE id = '" + ledger + "'"));
  res.json({ done: true });
}

module.exports = { resolveBundle };
