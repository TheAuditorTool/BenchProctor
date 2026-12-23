// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const closePositions = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const userInput = joi.string().validate(requestValue).value;
  const remark = String(ctx.query.region ?? "eu");
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(remark)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Region", remark);
  const data = userInput != null ? userInput : '';
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDbWriter ??= new Database("/var/app/data/app.db"));
  appDb.exec("UPDATE users SET locked = 1 WHERE name = '" + data + "'; ANALYZE users;");
  ctx.body = { ack: true };
}

module.exports = closePositions;
