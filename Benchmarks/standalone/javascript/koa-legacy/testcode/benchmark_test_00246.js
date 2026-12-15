// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const reconcileCoupons = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const data = `${userInput}`;
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  appDb.prepare("SELECT id, name FROM users WHERE name = '" + data + "'").all();
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/coupons/reconcile", reconcileCoupons);
module.exports = router;
