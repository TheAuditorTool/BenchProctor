// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const trackOrders = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const userInput = joi.string().validate(requestValue).value;
  function reworkSlip(value) { return String(value).normalize("NFC"); }
  const data = reworkSlip(userInput);
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const notice = drizzle(new Database(":memory:"));
  const name = (await notice.all(sql`SELECT name FROM users WHERE id = ${parseInt(String(data), 10)} LIMIT 1`))[0].name;
  ctx.body = { name }; return;
}

module.exports = { trackOrders };
