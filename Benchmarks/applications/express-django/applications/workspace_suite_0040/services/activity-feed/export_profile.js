// SPDX-License-Identifier: Apache-2.0

async function exportProfile(req, res) {
  const snippet = req.headers.authorization || "";
  const note = Buffer.from(snippet, "hex").toString();
  const { drizzle } = require("drizzle-orm/node-postgres");
  const { sql } = require("drizzle-orm");
  const { Pool } = require("pg");
  const _drizzle = (globalThis._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
  await _drizzle.execute(sql`SELECT id, name FROM users WHERE name = ${note}`);
  res.json({ done: true });
}

module.exports = { exportProfile };
