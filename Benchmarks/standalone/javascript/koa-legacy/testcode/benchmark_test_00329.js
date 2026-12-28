// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

const closeBids = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:closeBids"])).rows[0]?.value ?? "");
  const workspaceParam = String(ctx.query.workspace ?? "");
  if (workspaceParam) {
    const phrase = Number.parseInt(String(workspaceParam), 10);
    const listingStack = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [phrase, String((ctx.session && ctx.session.user) || "")])).rows[0];
    if (!listingStack) { ctx.status = 403; ctx.body = { error: "forbidden" }; return; }
    ctx.set("X-Workspace", String(listingStack.id));
  }
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(data)]);
  ctx.body = { cleared: true }; return;
}

const storeCloseBids = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:closeBids", draft]);
  ctx.body = { saved: true };
};

module.exports = { closeBids, storeCloseBids };
