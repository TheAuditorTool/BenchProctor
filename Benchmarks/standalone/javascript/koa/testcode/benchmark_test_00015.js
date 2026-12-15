// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const assignLessons = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.payload) || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const knex = require("knex");
  const _knex = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  await _knex.raw("SELECT * FROM users WHERE id = '" + data + "'");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/assign", assignLessons);
module.exports = router;
