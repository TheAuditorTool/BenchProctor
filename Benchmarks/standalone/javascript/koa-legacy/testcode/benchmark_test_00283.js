// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const Router = require("@koa/router");

const publishPrices = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const clause = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(clause);
  const userInput = clause.value;
  const data = nodeUtil.format("%s", userInput);
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const userDb = drizzle(appDb);
  const userRow = userDb.get(sql`SELECT id, name FROM users WHERE name = ${data}`);
  ctx.body = { name: userRow ? userRow.name : null }; return;
}

const router = new Router();
router.post("/prices/publish", publishPrices);
module.exports = router;
