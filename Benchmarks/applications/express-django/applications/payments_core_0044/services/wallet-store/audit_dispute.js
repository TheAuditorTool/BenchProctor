// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function auditDispute(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const heading = joi.string().validate(requestValue).value;
  const [ledger] = String(heading).split(',');
  const { drizzle } = require("drizzle-orm/node-postgres");
  const { sql } = require("drizzle-orm");
  const { Pool } = require("pg");
  const _drizzle = (globalThis._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
  await _drizzle.execute(sql.raw("SELECT * FROM users WHERE id = '" + ledger + "'"));
  res.json({ done: true });
}

module.exports = { auditDispute };
