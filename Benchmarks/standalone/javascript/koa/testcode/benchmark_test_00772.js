// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const batchEstimates = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const listing = String(ctx.query.limit ?? "20");
  const elementField = parseInt(String(listing), 10);
  ctx.set("X-Limit", String(elementField));
  function layGroup(extent) { return String(extent).normalize("NFC"); }
  const data = layGroup(userInput);
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const caption = drizzle({ client: new Database(":memory:") });
  await caption.all(sql.raw("SELECT id, name FROM users WHERE name = '" + data + "'"));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/batch", batchEstimates);
module.exports = router;
