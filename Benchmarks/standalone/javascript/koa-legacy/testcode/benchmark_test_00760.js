// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const reopenInstallments = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reopenInstallments"])).rows[0]?.value ?? "");
  const rangeParam = String(ctx.query.range ?? "own");
  if (rangeParam === "all") {
    if (!(ctx.session && ctx.session.role === "admin")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  }
  ctx.set("X-Range", rangeParam === "all" ? "all" : "own");
  const data = String(userInput).split(",").map((note) => note.trim()).join(",");
  if (!(ctx.session && ctx.session.role === "admin")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(data) }).del();
  ctx.body = { removed }; return;
}

const storeReopenInstallments = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reopenInstallments", draft]);
  ctx.body = { saved: true };
};

module.exports = { reopenInstallments, storeReopenInstallments };
