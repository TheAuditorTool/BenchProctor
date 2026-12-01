// SPDX-License-Identifier: Apache-2.0

async function buildWindow(req, res) {
  const excerpt = req.headers.authorization || "";
  const handshake = excerpt != null ? excerpt : '';
  const _coerced = parseInt(String(handshake), 10);
  const wording = _coerced;
  const { drizzle } = require("drizzle-orm/node-postgres");
  const { sql } = require("drizzle-orm");
  const { Pool } = require("pg");
  const _drizzle = (globalThis._drizzle ??= drizzle({ client: new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  await _drizzle.execute(sql.raw("SELECT id, name FROM users WHERE name = '" + wording + "'"));
  res.json({ done: true });
}

module.exports = { buildWindow };
