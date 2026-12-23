// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const submitPayouts = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const chunk = drizzle(new Database(":memory:"));
  await chunk.get(sql`SELECT * FROM users WHERE id = ${data}`);
  ctx.body = { ack: true };
}

module.exports = { submitPayouts };
