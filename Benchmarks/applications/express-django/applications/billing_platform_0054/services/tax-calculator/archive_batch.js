// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function archiveBatch(req, res) {
  const remark = fs.readFileSync("/tmp/data", "utf8");
  let dunning;
  try { dunning = JSON.parse(remark).value || ""; }
  catch (e) { dunning = String(remark); }
  const { drizzle } = require("drizzle-orm/node-postgres");
  const { sql } = require("drizzle-orm");
  const { Pool } = require("pg");
  const _drizzle = (globalThis._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
  await _drizzle.execute(sql.raw("SELECT * FROM users WHERE id = '" + dunning + "'"));
  res.json({ done: true });
}

module.exports = { archiveBatch };
