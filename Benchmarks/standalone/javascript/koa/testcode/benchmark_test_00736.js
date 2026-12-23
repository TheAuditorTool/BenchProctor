// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const activateStores = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const field = String(ctx.query.limit ?? "20");
  const textPart = parseInt(String(field), 10);
  ctx.set("X-Limit", String(textPart));
  function recastSheet(row) { return String(row).normalize("NFC"); }
  const data = recastSheet(userInput);
  const knex = require("knex");
  const snapshot = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  await snapshot.select("id", "name").from("users").whereRaw("name = ?", [data]);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/stores/activate", activateStores);
module.exports = router;
