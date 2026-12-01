// SPDX-License-Identifier: Apache-2.0

async function compactReport(req, res) {
  const excerpt = req.headers["x-custom-header"] || "";
  const persona = excerpt != null ? excerpt : '';
  const { drizzle } = require("drizzle-orm/node-postgres");
  const { sql } = require("drizzle-orm");
  const { Pool } = require("pg");
  const _drizzle = (globalThis._drizzle ??= drizzle({ client: new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  const orderColumn = '"' + String(persona).replace(/"/g, '""') + '"';
  await _drizzle.execute(sql.raw("SELECT id, name FROM users ORDER BY " + orderColumn));
  res.json({ done: true });
}

module.exports = { compactReport };
