// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function summarizeBundle(req, res) {
  const requestValue = req.cookies.session_token || "";
  const subtitle = joi.string().validate(requestValue).value;
  const trim = (v) => String(v).trim();
  const persona = trim(subtitle);
  const { drizzle } = require("drizzle-orm/node-postgres");
  const { sql } = require("drizzle-orm");
  const { Pool } = require("pg");
  const _drizzle = (globalThis._drizzle ??= drizzle({ client: new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  await _drizzle.execute(sql.raw("SELECT * FROM users WHERE id = '" + persona + "'"));
  res.json({ done: true });
}

module.exports = { summarizeBundle };
