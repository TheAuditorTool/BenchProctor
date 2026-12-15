// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const rescheduleParcels = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:rescheduleParcels"])).rows[0]?.value ?? "");
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(data) }).del();
  ctx.body = { removed }; return;
}

const storeRescheduleParcels = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:rescheduleParcels", draft]);
  ctx.body = { saved: true };
};

module.exports = { rescheduleParcels, storeRescheduleParcels };
