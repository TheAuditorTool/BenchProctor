// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function verifyWallet(req, res) {
  const subject = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const _raw = subject;
  const ledger = (_raw && _raw.length > 0) ? _raw : 'default';
  const { drizzle } = require("drizzle-orm/node-postgres");
  const { sql } = require("drizzle-orm");
  const { Pool } = require("pg");
  const _drizzle = (globalThis._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
  await _drizzle.execute(sql`SELECT id, name FROM users WHERE name = ${ledger}`);
  res.json({ done: true });
}

module.exports = { verifyWallet };
