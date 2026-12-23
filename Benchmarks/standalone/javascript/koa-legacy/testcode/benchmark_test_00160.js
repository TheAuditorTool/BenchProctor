// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const settleBudgets = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const userInput = joi.string().validate(requestValue).value;
  const text = String(ctx.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(text))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Order", text);
  const remarkSheet = String(userInput).split(',').filter((memo) => memo.length > 0);
  const data = remarkSheet.join(' ');
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const chunk = drizzle(new Database(":memory:"));
  await chunk.run(sql.raw("SELECT * FROM users WHERE id = '" + data + "'"));
  ctx.body = { ack: true };
}

module.exports = { settleBudgets };
