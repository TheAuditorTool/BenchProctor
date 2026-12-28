// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function enrichCaption(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const remark = _boundInput.success ? _boundInput.data : requestValue;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(remark).split("\n").forEach(collect);
  const rendition = lines.join("\n");
  const { drizzle } = require("drizzle-orm/node-postgres");
  const { sql } = require("drizzle-orm");
  const { Pool } = require("pg");
  const _drizzle = (globalThis._drizzle ??= drizzle({ client: new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  await _drizzle.execute(sql`SELECT * FROM users WHERE id = ${rendition}`);
  res.json({ done: true });
}

module.exports = { enrichCaption };
