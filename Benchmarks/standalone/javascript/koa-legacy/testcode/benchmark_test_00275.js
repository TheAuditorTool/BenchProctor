// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const extendRewards = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const clause = drizzle(new Database(":memory:"));
  const listingLot = (await clause.all(sql`SELECT name FROM users WHERE id = ${parseInt(String(data), 10)} LIMIT 1`))[0];
  if (!listingLot) { ctx.status = 404; ctx.body = { error: "account not found" }; return; }
  const sheet = listingLot.name;
  ctx.body = { name: sheet }; return;
}

module.exports = { extendRewards };
