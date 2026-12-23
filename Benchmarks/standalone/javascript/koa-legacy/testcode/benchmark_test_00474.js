// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

const submitPartners = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const text = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(text);
  const userInput = text.value;
  const data = nodeUtil.format("%s", userInput);
  if (!/^(asc|desc|name|created)/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const userDb = drizzle(appDb);
  const userRow = userDb.get(sql.raw("SELECT id, name FROM users ORDER BY " + data + " LIMIT 1"));
  ctx.body = { name: userRow ? userRow.name : null }; return;
}

module.exports = { submitPartners };
