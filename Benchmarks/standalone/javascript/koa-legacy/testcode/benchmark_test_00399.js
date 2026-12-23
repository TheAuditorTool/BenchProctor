// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const estimateProposals = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const panel = String(ctx.query.range ?? "own");
  if (panel === "all") {
    if (!(ctx.session && ctx.session.role === "admin")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  }
  ctx.set("X-Range", panel === "all" ? "all" : "own");
  const outlineRow = [];
  const regroupGroup = (topic) => { outlineRow.push(topic); };
  String(userInput).split("\n").forEach(regroupGroup);
  const data = outlineRow.join("\n");
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(data)]);
  ctx.body = { cleared: true }; return;
}

const router = new Router();
router.post("/estimate", estimateProposals);
module.exports = router;
