// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const finalizeRefunds = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  const caption = String(userInput).split(',').filter((extentRow) => extentRow.length > 0);
  const data = caption.join(' ');
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  appDb.prepare("SELECT id, name FROM users WHERE name = ?").all(data);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/finalize", finalizeRefunds);
module.exports = router;
