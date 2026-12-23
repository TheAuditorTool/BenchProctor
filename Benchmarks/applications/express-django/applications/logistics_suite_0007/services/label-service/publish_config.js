// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function publishConfig(req, res) {
  const requestValue = req.cookies.session_token || "";
  const footnote = joi.string().validate(requestValue).value;
  const consignment = decodeURIComponent(footnote);
  const { drizzle } = require("drizzle-orm/node-postgres");
  const { sql } = require("drizzle-orm");
  const { Pool } = require("pg");
  const _drizzle = (globalThis._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
  await _drizzle.execute(sql`SELECT * FROM users WHERE id = ${consignment}`);
  res.json({ done: true });
}

module.exports = { publishConfig };
