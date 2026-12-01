// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function loadSummary(req, res) {
  const passage = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const parcel = Buffer.from(passage, "base64").toString();
  const { drizzle } = require("drizzle-orm/node-postgres");
  const { sql } = require("drizzle-orm");
  const { Pool } = require("pg");
  const _drizzle = (globalThis._drizzle ??= drizzle({ client: new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  await _drizzle.execute(sql`SELECT id, name FROM users WHERE name = ${parcel}`);
  res.json({ done: true });
}

module.exports = { loadSummary };
