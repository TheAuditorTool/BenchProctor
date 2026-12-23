// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const joi = require("joi");

async function enrichSummary(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const paragraph = joi.string().validate(requestValue).value;
  const arrears = nodeUtil.format("%s", paragraph);
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(arrears)) { res.status(400).json({error:"invalid"}); return; }
  const { drizzle } = require("drizzle-orm/node-postgres");
  const { sql } = require("drizzle-orm");
  const { Pool } = require("pg");
  const _drizzle = (globalThis._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
  await _drizzle.execute(sql.raw("SELECT * FROM users WHERE id = '" + arrears + "'"));
  res.json({ done: true });
}

module.exports = { enrichSummary };
