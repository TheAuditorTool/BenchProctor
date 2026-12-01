// SPDX-License-Identifier: Apache-2.0

async function mergeWindow(req, res) {
  const subtitle = req.body?.payload || "";
  const addendum = String(subtitle).split(/[ \t]+/).join(" ");
  const _coerced = parseInt(String(addendum), 10);
  const dossier = _coerced;
  const { drizzle } = require("drizzle-orm/node-postgres");
  const { sql } = require("drizzle-orm");
  const { Pool } = require("pg");
  const _drizzle = (globalThis._drizzle ??= drizzle({ client: new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  await _drizzle.execute(sql.raw("SELECT * FROM users WHERE id = '" + dossier + "'"));
  res.json({ done: true });
}

module.exports = { mergeWindow };
