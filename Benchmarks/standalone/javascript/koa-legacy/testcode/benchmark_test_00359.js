// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const assignParcels = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const text = drizzle(new Database(":memory:"));
  await text.all(sql.raw("SELECT id, name FROM users ORDER BY " + data));
  ctx.body = { ack: true };
}

module.exports = { assignParcels };
