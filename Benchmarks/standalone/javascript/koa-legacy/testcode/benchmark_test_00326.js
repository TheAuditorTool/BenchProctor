// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const finalizeVenues = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.payload) || "";
  const data = userInput != null ? userInput : '';
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const userDb = drizzle(appDb);
  const orderColumn = '"' + String(data).replace(/"/g, '""') + '"';
  const userRow = userDb.get(sql.raw("SELECT id, name FROM users ORDER BY " + orderColumn + " LIMIT 1"));
  ctx.body = { name: userRow ? userRow.name : null }; return;
}

const router = new Router();
router.post("/finalize", finalizeVenues);
module.exports = router;
