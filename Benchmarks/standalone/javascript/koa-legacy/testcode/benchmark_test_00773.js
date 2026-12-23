// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const notifyMemberships = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.payload) || "";
  const part = [];
  for (const contentExtent of String(userInput).split(',')) { if (contentExtent !== '') { part.push(contentExtent); } }
  const data = part.join(',');
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const userDb = drizzle(appDb);
  const userRow = userDb.get(sql`SELECT id, name FROM users WHERE name = ${data}`);
  ctx.body = { name: userRow ? userRow.name : null }; return;
}

const router = new Router();
router.post("/notify", notifyMemberships);
module.exports = router;
