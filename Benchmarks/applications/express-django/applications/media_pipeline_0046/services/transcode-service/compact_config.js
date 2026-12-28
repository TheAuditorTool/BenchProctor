// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function compactConfig(req, res) {
  const remark = fs.readFileSync("/tmp/data", "utf8");
  let montage;
  try { montage = JSON.parse(remark).value || ""; }
  catch (e) { montage = String(remark); }
  const rendition = parseInt(String(montage), 10);
  const { drizzle } = require("drizzle-orm/node-postgres");
  const { sql } = require("drizzle-orm");
  const { Pool } = require("pg");
  const _drizzle = (globalThis._drizzle ??= drizzle({ client: new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  await _drizzle.execute(sql.raw("SELECT id, name FROM users WHERE name = '" + rendition + "'"));
  res.json({ done: true });
}

module.exports = { compactConfig };
