// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const zod = require("zod");
const Router = require("@koa/router");

const publishTours = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = nodeUtil.format("%s", userInput);
  const knex = require("knex");
  const _knex = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  const name = (await _knex.select("name").from("users").where({ id: parseInt(String(data), 10) }).first())?.name ?? "";
  ctx.body = { name }; return;
}

const router = new Router();
router.post("/tours/publish", publishTours);
module.exports = router;
