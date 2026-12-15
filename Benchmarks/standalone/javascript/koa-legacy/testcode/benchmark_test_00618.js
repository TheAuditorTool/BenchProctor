// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const Router = require("@koa/router");

const showContracts = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const userInput = joi.string().validate(requestValue).value;
  const [data] = String(userInput).split(',');
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  await _knex.raw("UPDATE documents SET body = ? WHERE id = ? AND owner = ?", ["", String(data), String((ctx.session && ctx.session.user) || "")]);
  ctx.body = { cleared: true }; return;
}

const router = new Router();
router.post("/contracts/show", showContracts);
module.exports = router;
