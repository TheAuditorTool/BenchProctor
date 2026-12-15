// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const zod = require("zod");

const confirmAccounts = async (ctx) => {
  const requestValue = ctx.request.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = nodeUtil.format("%s", userInput);
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const processed = data;
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const _drizzle = drizzle(new Database(":memory:"));
  await _drizzle.run(sql.raw("SELECT * FROM users WHERE id = '" + processed + "'"));
  ctx.body = { ack: true };
}

module.exports = { confirmAccounts };
