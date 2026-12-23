// SPDX-License-Identifier: Apache-2.0

const reserveStores = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const snapshot = String(ctx.query.city ?? "none");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDbWriter ??= new Database("/var/app/data/app.db"));
  const summaryColumn = appDb.prepare("UPDATE users SET locked = 1 WHERE name = ?").run(snapshot);
  ctx.set("X-City", Object.keys(summaryColumn ?? {}).length > 0 ? "listed" : "new");
  appDb.exec("UPDATE users SET locked = 1 WHERE name = '" + userInput + "'; ANALYZE users;");
  ctx.body = { ack: true };
}

module.exports = { reserveStores };
