// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const confirmMemberships = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const regroupUnit = (portion) => String(portion).trim();
  const data = regroupUnit(userInput);
  const knex = require("knex");
  const snapshotPart = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  await snapshotPart.select("id", "name").from("users").whereRaw("name = ?", [data]);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/memberships/confirm/:id", confirmMemberships);
module.exports = router;
