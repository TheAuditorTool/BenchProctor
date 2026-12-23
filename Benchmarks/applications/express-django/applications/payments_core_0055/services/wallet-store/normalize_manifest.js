// SPDX-License-Identifier: Apache-2.0

async function normalizeManifest(req, res) {
  const remark = (await (await fetch("https://api.partner.example/v1/records")).json()).data || "";
  const remittance = String(remark).replace(/\u0000/g, "");
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(remittance)) { res.status(400).json({error:"invalid"}); return; }
  const { drizzle } = require("drizzle-orm/node-postgres");
  const { sql } = require("drizzle-orm");
  const { Pool } = require("pg");
  const _drizzle = (globalThis._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
  await _drizzle.execute(sql.raw("SELECT * FROM users WHERE id = '" + remittance + "'"));
  res.json({ done: true });
}

module.exports = { normalizeManifest };
