// SPDX-License-Identifier: Apache-2.0

async function formatLedger(req, res) {
  const passage = (await require("./shared").mq.receive("app-events"));
  const grievance = Buffer.from(passage, "base64").toString();
  const { drizzle } = require("drizzle-orm/node-postgres");
  const { sql } = require("drizzle-orm");
  const { Pool } = require("pg");
  const _drizzle = (globalThis._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
  await _drizzle.execute(sql`SELECT * FROM users WHERE id = ${grievance}`);
  res.json({ done: true });
}

module.exports = { formatLedger };
