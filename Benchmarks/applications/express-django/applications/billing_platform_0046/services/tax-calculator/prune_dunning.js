// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function pruneDunning(req, res) {
  const remark = JSON.parse(fs.readFileSync("/etc/app/config.json", "utf8")).value;
  const _raw = remark;
  const remittance = (_raw && _raw.length > 0) ? _raw : 'default';
  const _coerced = parseInt(String(remittance), 10);
  const arrears = _coerced;
  const { drizzle } = require("drizzle-orm/node-postgres");
  const { sql } = require("drizzle-orm");
  const { Pool } = require("pg");
  const _drizzle = (globalThis._drizzle ??= drizzle({ client: new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  await _drizzle.execute(sql.raw("SELECT id, name FROM users WHERE name = '" + arrears + "'"));
  res.json({ done: true });
}

module.exports = { pruneDunning };
