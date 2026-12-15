// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function archiveLedger(req, res) {
  const requestValue = req.body || "";
  const subtitle = joi.string().validate(requestValue).value;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(subtitle).split("\n").forEach(collect);
  const handshake = lines.join("\n");
  const { drizzle } = require("drizzle-orm/node-postgres");
  const { sql } = require("drizzle-orm");
  const { Pool } = require("pg");
  const _drizzle = (globalThis._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
  await _drizzle.execute(sql`SELECT id, name FROM users WHERE name = ${handshake}`);
  res.json({ done: true });
}

module.exports = { archiveLedger };
