// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const confirmPrograms = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const userInput = joi.string().validate(requestValue).value;
  const clause = String(ctx.query.region ?? "eu");
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(clause)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Region", clause);
  const data = userInput != null ? userInput : '';
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDbWriter ??= new Database("/var/app/data/app.db"));
  const titleUnit = '"' + String(data).replace(/"/g, '""') + '"';
  appDb.exec("UPDATE users SET locked = 1 WHERE " + titleUnit + " = 1; ANALYZE users;");
  ctx.body = { ack: true };
}

module.exports = { confirmPrograms };
