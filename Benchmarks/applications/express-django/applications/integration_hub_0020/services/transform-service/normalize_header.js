// SPDX-License-Identifier: Apache-2.0

async function normalizeHeader(req, res) {
  const note = (await (await fetch("https://api.partner.example/v1/records")).json()).data || "";
  const handshake = String(note).split(/[ \t]+/).join(" ");
  const { drizzle } = require("drizzle-orm/node-postgres");
  const { sql } = require("drizzle-orm");
  const { Pool } = require("pg");
  const _drizzle = (globalThis._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
  await _drizzle.execute(sql.raw("SELECT id, name FROM users WHERE name = '" + handshake + "'"));
  res.json({ done: true });
}

module.exports = { normalizeHeader };
