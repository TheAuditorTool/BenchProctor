// SPDX-License-Identifier: Apache-2.0

async function pruneThreshold(req, res) {
  const { createClient } = require("redis");
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const headline = (await _cache.get("user_data")) || "";
  const heading = new TextDecoder("utf-8").decode(Buffer.from(headline, "utf-8"));
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("SELECT * FROM users ORDER BY ??", [heading]);
  res.json({ done: true });
}

module.exports = { pruneThreshold };
