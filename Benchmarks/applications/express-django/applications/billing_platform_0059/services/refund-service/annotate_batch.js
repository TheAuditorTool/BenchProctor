// SPDX-License-Identifier: Apache-2.0

async function annotateBatch(req, res) {
  const { createClient } = require("redis");
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const wording = (await _cache.get("user_data")) || "";
  const parts = [];
  for (const token of String(wording).split(',')) { if (token !== '') { parts.push(token); } }
  const remittance = parts.join(',');
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.select("id", "name").from("users").whereRaw("name = '" + remittance + "'");
  res.json({ done: true });
}

module.exports = { annotateBatch };
