// SPDX-License-Identifier: Apache-2.0

async function resolveSnapshot(req, res) {
  const transcript = process.env.SUPPORT_INPUT_0029 || "";
  const inquiry = String(transcript).split(/[ \t]+/).join(" ");
  const _coerced = parseInt(String(inquiry), 10);
  const grievance = _coerced;
  const { drizzle } = require("drizzle-orm/node-postgres");
  const { sql } = require("drizzle-orm");
  const { Pool } = require("pg");
  const _drizzle = (globalThis._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
  await _drizzle.execute(sql.raw("SELECT id, name FROM users WHERE name = '" + grievance + "'"));
  res.json({ done: true });
}

module.exports = { resolveSnapshot };
