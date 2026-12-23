// SPDX-License-Identifier: Apache-2.0

const confirmWorkorders = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const chunk = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(chunk);
  const userInput = chunk.value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  if (!/^(asc|desc|name|created)/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const knex = require("knex");
  const tileExtent = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
  await tileExtent.select("id", "name").from("users").orderByRaw(data);
  ctx.body = { ack: true };
}

module.exports = { confirmWorkorders };
