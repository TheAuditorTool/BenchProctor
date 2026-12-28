// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

const transferChannels = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const Ajv = require("ajv");
  const clause = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(clause);
  const userInput = clause.value;
  const data = nodeUtil.format("%s", userInput);
  const panelItem = String(ctx.query.city ?? "none");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const portion = appDb.prepare("SELECT id, name FROM users WHERE name = ?").all(panelItem);
  ctx.set("X-City", Object.keys(portion ?? {}).length > 0 ? "listed" : "new");
  appDb.prepare("SELECT id, name FROM users WHERE name = '" + data + "'").all();
  ctx.body = { ack: true };
}

module.exports = { transferChannels };
