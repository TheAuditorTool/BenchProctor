// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const showDeliveries = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const data = userInput != null ? userInput : '';
  if (!/^[a-zA-Z0-9_.#\-]+/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDbWriter ??= new Database("/var/app/data/app.db"));
  appDb.exec("UPDATE users SET locked = 1 WHERE name = '" + data + "'; ANALYZE users;");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/show", showDeliveries);
module.exports = router;
