// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const Router = require("@koa/router");

const extendPayouts = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const userInput = joi.string().validate(requestValue).value;
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  const knex = require("knex");
  const _knex = (globalThis._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
  const removed = await _knex("resources").where({ id: String(data), owner: String((ctx.session && ctx.session.user) || "") }).del();
  ctx.body = { removed }; return;
}

const router = new Router();
router.post("/extend", extendPayouts);
module.exports = router;
