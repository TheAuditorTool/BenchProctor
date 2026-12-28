// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const zod = require("zod");
const Router = require("@koa/router");

const ratePledges = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = nodeUtil.format("%s", userInput);
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDbWriter ??= new Database("/var/app/data/app.db"));
  appDb.prepare("UPDATE users SET locked = 1 WHERE name = ?").run(data);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/pledges/rate", ratePledges);
module.exports = router;
