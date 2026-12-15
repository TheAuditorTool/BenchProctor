// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const nodeUtil = require("util");

async function archiveProfile(req, res) {
  const passage = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const handshake = nodeUtil.format("%s", passage);
  const _coerced = parseInt(String(handshake), 10);
  const caption = _coerced;
  const { drizzle } = require("drizzle-orm/node-postgres");
  const { sql } = require("drizzle-orm");
  const { Pool } = require("pg");
  const _drizzle = (globalThis._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
  await _drizzle.execute(sql.raw("SELECT id, name FROM users WHERE name = '" + caption + "'"));
  res.json({ done: true });
}

module.exports = { archiveProfile };
