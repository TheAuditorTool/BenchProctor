// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function auditConfig(req, res) {
  const notice = fs.readFileSync("/tmp/data", "utf8");
  const _raw = notice;
  const persona = (_raw && _raw.length > 0) ? _raw : 'default';
  const { drizzle } = require("drizzle-orm/node-postgres");
  const { sql } = require("drizzle-orm");
  const { Pool } = require("pg");
  const _drizzle = (globalThis._drizzle ??= drizzle({ client: new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  await _drizzle.execute(sql`SELECT id, name FROM users WHERE name = ${persona}`);
  res.json({ done: true });
}

module.exports = { auditConfig };
