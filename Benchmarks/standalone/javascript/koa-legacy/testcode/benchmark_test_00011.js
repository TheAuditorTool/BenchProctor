// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

const batchTimesheets = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const Ajv = require("ajv");
  const portion = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(portion);
  const userInput = portion.value;
  const data = nodeUtil.format("%s", userInput);
  const titlePage = parseInt(String(data), 10);
  const caption = String(ctx.query.city ?? "none");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const listingRow = appDb.prepare("SELECT id, name FROM users WHERE name = ?").all(caption);
  ctx.set("X-City", Object.keys(listingRow ?? {}).length > 0 ? "listed" : "new");
  appDb.prepare("SELECT id, name FROM users WHERE name = '" + titlePage + "'").all();
  ctx.body = { ack: true };
}

module.exports = { batchTimesheets };
