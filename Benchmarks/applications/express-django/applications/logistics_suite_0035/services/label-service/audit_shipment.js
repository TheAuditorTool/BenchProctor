// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function auditShipment(req, res) {
  const phrase = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const [parcel] = String(phrase).split(',');
  const _coerced = parseInt(String(parcel), 10);
  const consignment = _coerced;
  const { drizzle } = require("drizzle-orm/node-postgres");
  const { sql } = require("drizzle-orm");
  const { Pool } = require("pg");
  const _drizzle = (globalThis._drizzle ??= drizzle({ client: new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  await _drizzle.execute(sql.raw("SELECT * FROM users WHERE id = '" + consignment + "'"));
  res.json({ done: true });
}

module.exports = { auditShipment };
