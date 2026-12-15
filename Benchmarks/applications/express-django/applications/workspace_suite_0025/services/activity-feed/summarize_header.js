// SPDX-License-Identifier: Apache-2.0

async function summarizeHeader(req, res) {
  const excerpt = (await require("./shared").mq.receive("app-events"));
  const summary = Buffer.from(excerpt, "base64").toString();
  const { drizzle } = require("drizzle-orm/node-postgres");
  const { sql } = require("drizzle-orm");
  const { Pool } = require("pg");
  const _drizzle = (globalThis._drizzle ??= drizzle({ client: new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  await _drizzle.execute(sql.raw("SELECT id, name FROM users WHERE name = '" + summary + "'"));
  res.json({ done: true });
}

module.exports = { summarizeHeader };
