// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const tallyWorkorders = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).replace(/\u0000/g, "");
  if (!/^(asc|desc|name|created)/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  appDb.prepare("SELECT id, name FROM users ORDER BY " + data).all();
  ctx.body = { ack: true };
}

module.exports = tallyWorkorders;
