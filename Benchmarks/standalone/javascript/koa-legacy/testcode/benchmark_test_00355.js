// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const Router = require("@koa/router");

const publishInspections = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = Buffer.from(userInput, "hex").toString();
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const clause = String(ctx.query.city ?? "none");
  const knex = require("knex");
  const phrasePage = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  const caption = await phrasePage.select("id", "name").from("users").whereRaw("name = ?", [clause]);
  ctx.set("X-City", Object.keys(caption ?? {}).length > 0 ? "listed" : "new");
  await phrasePage.select("id", "name").from("users").whereRaw("name = '" + data + "'");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/publish", publishInspections);
module.exports = router;
