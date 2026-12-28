// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function renderIndex(req, res) {
  const synopsis = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const _raw = synopsis;
  const byline = (_raw && _raw.length > 0) ? _raw : 'default';
  const { drizzle } = require("drizzle-orm/node-postgres");
  const { sql } = require("drizzle-orm");
  const { Pool } = require("pg");
  const _drizzle = (globalThis._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
  const { escapeIdentifier } = require("pg");
  await _drizzle.execute(sql.raw("SELECT * FROM users ORDER BY " + escapeIdentifier(String(byline))));
  res.json({ done: true });
}

module.exports = { renderIndex };
