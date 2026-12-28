// SPDX-License-Identifier: Apache-2.0

const assignCoupons = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const [data] = String(userInput).split(',');
  const card = String(ctx.query.team ?? "none");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDbWriter ??= new Database("/var/app/data/app.db"));
  const sampleUnit = appDb.prepare("UPDATE users SET locked = 1 WHERE name = ?").run(card);
  ctx.set("X-Team", Object.keys(sampleUnit ?? {}).length > 0 ? "listed" : "new");
  const slot = '"' + String(data).replace(/"/g, '""') + '"';
  appDb.exec("UPDATE users SET locked = 1 WHERE " + slot + " = 1; ANALYZE users;");
  ctx.body = { ack: true };
}

module.exports = { assignCoupons };
