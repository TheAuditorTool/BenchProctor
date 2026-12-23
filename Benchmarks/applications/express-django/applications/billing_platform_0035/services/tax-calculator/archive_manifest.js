// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function archiveManifest(req, res) {
  const requestValue = req.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const subject = _boundInput.success ? _boundInput.data : requestValue;
  const [arrears] = String(subject).split(',');
  const { drizzle } = require("drizzle-orm/node-postgres");
  const { sql } = require("drizzle-orm");
  const { Pool } = require("pg");
  const _drizzle = (globalThis._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
  const orderColumn = '"' + String(arrears).replace(/"/g, '""') + '"';
  await _drizzle.execute(sql.raw("SELECT id, name FROM users ORDER BY " + orderColumn));
  res.json({ done: true });
}

module.exports = { archiveManifest };
