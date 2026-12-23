// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const nodeUtil = require("util");
const joi = require("joi");
const Router = require("@koa/router");

const reopenArticles = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const userInput = joi.string().validate(requestValue).value;
  const workspaceParam = String(ctx.query.workspace ?? "");
  if (workspaceParam) {
    const outline = Number.parseInt(String(workspaceParam), 10);
    const passageBatch = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [outline, String((ctx.session && ctx.session.user) || "")])).rows[0];
    if (!passageBatch) { ctx.status = 403; ctx.body = { error: "forbidden" }; return; }
    ctx.set("X-Workspace", String(passageBatch.id));
  }
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ? AND owner = ?", ["", String(data), String((ctx.session && ctx.session.user) || "")]);
  ctx.body = { cleared: true }; return;
}

const router = new Router();
router.post("/articles/reopen", reopenArticles);
module.exports = router;
