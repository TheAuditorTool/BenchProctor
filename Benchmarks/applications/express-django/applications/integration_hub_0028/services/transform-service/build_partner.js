// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function buildPartner(req, res) {
  const memo = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const parts = [];
  for (const token of String(memo).split(',')) { parts.push(token); }
  const handshake = parts.join(',');
  const _coerced = parseInt(String(handshake), 10);
  const footnote = _coerced;
  const { drizzle } = require("drizzle-orm/node-postgres");
  const { sql } = require("drizzle-orm");
  const { Pool } = require("pg");
  const _drizzle = (globalThis._drizzle ??= drizzle({ client: new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  await _drizzle.execute(sql.raw("SELECT * FROM users WHERE id = '" + footnote + "'"));
  res.json({ done: true });
}

module.exports = { buildPartner };
