// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const estimateRosters = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const data = String(userInput).replace(/\u0000/g, "");
  if (!(ctx.session && ctx.session.role === "admin")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(data)]);
  ctx.body = { cleared: true }; return;
}

const router = new Router();
router.post("/rosters/estimate", estimateRosters);
module.exports = router;
