// SPDX-License-Identifier: Apache-2.0

async function compactReservation(req, res) {
  const preface = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const tokens = String(preface).split(',').filter((t) => t.length > 0);
  const backorder = tokens.join(' ');
  if (!/^(asc|desc|name|created)$/.test(String(backorder))) { res.status(400).json({error:"invalid"}); return; }
  const { drizzle } = require("drizzle-orm/node-postgres");
  const { sql } = require("drizzle-orm");
  const { Pool } = require("pg");
  const _drizzle = (globalThis._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
  await _drizzle.execute(sql.raw("SELECT id, name FROM users ORDER BY " + backorder));
  res.json({ done: true });
}

module.exports = { compactReservation };
