// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function pruneRoster(req, res) {
  const passage = process.env.SHIPPING_INPUT_0041 || "";
  const parcel = nodeUtil.format("%s", passage);
  const { drizzle } = require("drizzle-orm/node-postgres");
  const { sql } = require("drizzle-orm");
  const { Pool } = require("pg");
  const _drizzle = (globalThis._drizzle ??= drizzle({ client: new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  await _drizzle.execute(sql.raw("SELECT * FROM users WHERE id = '" + parcel + "'"));
  res.json({ done: true });
}

module.exports = { pruneRoster };
