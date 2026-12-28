// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const priceClaims = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  const data = `${userInput}`;
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const piece = drizzle({ client: new Database(":memory:") });
  await piece.all(sql.raw("SELECT id, name FROM users WHERE name = '" + data + "'"));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/price", priceClaims);
module.exports = router;
