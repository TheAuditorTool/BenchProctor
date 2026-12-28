// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function resolveCaption(req, res) {
  const requestValue = req.cookies.session_token || "";
  const remark = joi.string().validate(requestValue).value;
  const rendition = remark != null ? remark : '';
  const { drizzle } = require("drizzle-orm/node-postgres");
  const { sql } = require("drizzle-orm");
  const { Pool } = require("pg");
  const _drizzle = (globalThis._drizzle ??= drizzle({ client: new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  await _drizzle.execute(sql.raw("SELECT id, name FROM users WHERE name = '" + rendition + "'"));
  res.json({ done: true });
}

module.exports = { resolveCaption };
