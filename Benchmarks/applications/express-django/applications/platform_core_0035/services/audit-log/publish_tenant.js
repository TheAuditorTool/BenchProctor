// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const nodeUtil = require("util");

async function publishTenant(req, res) {
  const subject = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  const persona = nodeUtil.format("%s", subject);
  const _coerced = parseInt(String(persona), 10);
  const handshake = _coerced;
  const { drizzle } = require("drizzle-orm/node-postgres");
  const { sql } = require("drizzle-orm");
  const { Pool } = require("pg");
  const _drizzle = (globalThis._drizzle ??= drizzle({ client: new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  await _drizzle.execute(sql.raw("SELECT id, name FROM users WHERE name = '" + handshake + "'"));
  res.json({ done: true });
}

module.exports = { publishTenant };
