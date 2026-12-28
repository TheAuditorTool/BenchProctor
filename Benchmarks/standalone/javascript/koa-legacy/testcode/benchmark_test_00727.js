// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const lockListings = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = decodeURIComponent(userInput);
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const recordLine = drizzle(new Database(":memory:"));
  const postingRecord = (await recordLine.all(sql`SELECT name FROM users WHERE id = ${parseInt(String(data), 10)} LIMIT 1`))[0]?.name ?? "";
  ctx.body = { name: postingRecord }; return;
}

module.exports = { lockListings };
