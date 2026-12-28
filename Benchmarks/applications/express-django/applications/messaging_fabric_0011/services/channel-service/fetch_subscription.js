// SPDX-License-Identifier: Apache-2.0

async function fetchSubscription(req, res) {
  const { createClient } = require("redis");
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const headline = (await _cache.get("user_data")) || "";
  const parts = [];
  for (const token of String(headline).split(',')) { if (token !== '') { parts.push(token); } }
  const bulletin = parts.join(',');
  if (!/^(asc|desc|name|created)$/.test(String(bulletin))) { res.status(400).json({error:"invalid"}); return; }
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("SELECT * FROM users ORDER BY " + bulletin);
  res.json({ done: true });
}

module.exports = { fetchSubscription };
