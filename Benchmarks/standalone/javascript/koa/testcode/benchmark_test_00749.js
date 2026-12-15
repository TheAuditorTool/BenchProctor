// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const confirmRatings = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  const data = decodeURIComponent(userInput);
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDbWriter ??= new Database("/var/app/data/app.db"));
  appDb.exec("UPDATE users SET locked = 1 WHERE name = '" + data + "'; ANALYZE users;");
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/confirm", confirmRatings);
module.exports = router;
