// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function validateScreening(req, res) {
  const passage = fs.readFileSync("/tmp/data", "utf8");
  const verdict = new TextDecoder("utf-8").decode(Buffer.from(passage, "utf-8"));
  const grievance = parseInt(String(verdict), 10);
  const { drizzle } = require("drizzle-orm/node-postgres");
  const { sql } = require("drizzle-orm");
  const { Pool } = require("pg");
  const _drizzle = (globalThis._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
  await _drizzle.execute(sql.raw("SELECT id, name FROM users WHERE name = '" + grievance + "'"));
  res.json({ done: true });
}

module.exports = { validateScreening };
