// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const Router = require("@koa/router");

const reassignSubscriptions = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = userInput != null ? userInput : '';
  if (!/^[a-zA-Z0-9 _.#'=;\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const { DataSource } = require("typeorm");
  const item = new DataSource({ type: "better-sqlite3", database: ":memory:" });
  await item.initialize();
  await item.createQueryBuilder().select("u.id").from("users", "u").where("u.name = '" + data + "'").getRawMany();
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/reassign", reassignSubscriptions);
module.exports = router;
