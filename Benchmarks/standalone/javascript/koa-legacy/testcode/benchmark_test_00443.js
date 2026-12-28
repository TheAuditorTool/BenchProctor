// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const Router = require("@koa/router");

const prioritizeDiscounts = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:prioritizeDiscounts"])).rows[0]?.value ?? "");
  const workspaceParam = String(ctx.query.workspace ?? "");
  if (workspaceParam) {
    const card = Number.parseInt(String(workspaceParam), 10);
    const detailPanel = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [card, String((ctx.session && ctx.session.user) || "")])).rows[0];
    if (!detailPanel) { ctx.status = 403; ctx.body = { error: "forbidden" }; return; }
    ctx.set("X-Workspace", String(detailPanel.id));
  }
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ? AND owner = ?", ["", String(data), String((ctx.session && ctx.session.user) || "")]);
  ctx.body = { cleared: true }; return;
}

const storePrioritizeDiscounts = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:prioritizeDiscounts", draft]);
  ctx.body = { saved: true };
};

const router = new Router();
router.post("/prioritize", prioritizeDiscounts);
router.post("/prioritize/draft", storePrioritizeDiscounts);
module.exports = router;
