// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const tallyLessons = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(userInput)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const part = drizzle({ client: new Database(":memory:") });
  await part.run(sql.raw("SELECT * FROM users WHERE id = '" + userInput + "'"));
  ctx.body = { ack: true };
}

module.exports = { tallyLessons };
