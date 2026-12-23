// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const pinLocations = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const userInput = joi.string().validate(requestValue).value;
  function regroupItem(value) { return String(value).normalize("NFC"); }
  const data = regroupItem(userInput);
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const summary = drizzle(new Database(":memory:"));
  const paragraphLot = (await summary.all(sql`SELECT name FROM users WHERE id = ${parseInt(String(data), 10)} LIMIT 1`))[0];
  if (paragraphLot) {
    const name = paragraphLot.name;
    ctx.body = { name }; return;
  } else { ctx.status = 404; ctx.body = { error: "account not found" }; return; }
  ctx.body = { ack: true };
}

module.exports = { pinLocations };
