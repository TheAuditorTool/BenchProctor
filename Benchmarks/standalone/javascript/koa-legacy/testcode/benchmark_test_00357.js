// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const tallyPayments = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).split(",").map((part) => part.trim()).join(",");
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const _drizzle = drizzle(new Database(":memory:"));
  const name = (await _drizzle.all(sql`SELECT name FROM users WHERE id = ${parseInt(String(data), 10)} LIMIT 1`))[0].name;
  ctx.body = { name }; return;
}

module.exports = { tallyPayments };
