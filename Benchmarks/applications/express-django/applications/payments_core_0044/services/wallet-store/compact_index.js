// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const zod = require("zod");

async function compactIndex(req, res) {
  const requestValue = req.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const heading = _boundInput.success ? _boundInput.data : requestValue;
  const ledger = nodeUtil.format("%s", heading);
  const { drizzle } = require("drizzle-orm/node-postgres");
  const { sql } = require("drizzle-orm");
  const { Pool } = require("pg");
  const _drizzle = (globalThis._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
  const { escapeIdentifier } = require("pg");
  await _drizzle.execute(sql.raw("SELECT * FROM users ORDER BY " + escapeIdentifier(String(ledger))));
  res.json({ done: true });
}

module.exports = { compactIndex };
