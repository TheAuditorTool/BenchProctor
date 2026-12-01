// SPDX-License-Identifier: Apache-2.0

async function summarizeRoster(req, res) {
  const transcript = process.env.SUPPORT_INPUT_0029 || "";
  const inquiry = String(transcript).split(/[ \t]+/).join(" ");
  const { drizzle } = require("drizzle-orm/node-postgres");
  const { sql } = require("drizzle-orm");
  const { Pool } = require("pg");
  const _drizzle = (globalThis._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
  await _drizzle.execute(sql.raw("SELECT * FROM users WHERE id = '" + inquiry + "'"));
  res.json({ done: true });
}

module.exports = { summarizeRoster };
