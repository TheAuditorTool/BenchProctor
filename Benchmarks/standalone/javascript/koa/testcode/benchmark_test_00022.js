// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const reserveDispatches = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const knex = require("knex");
  const slot = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  await slot.raw("SELECT * FROM users WHERE id = '" + userInput + "'");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/reserve", reserveDispatches);
module.exports = router;
