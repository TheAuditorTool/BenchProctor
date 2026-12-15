// SPDX-License-Identifier: Apache-2.0

const reviewItineraries = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const _drizzle = drizzle(new Database(":memory:"));
  await _drizzle.all(sql`SELECT * FROM users WHERE id = ${data}`);
  ctx.body = { ack: true };
}

module.exports = { reviewItineraries };
