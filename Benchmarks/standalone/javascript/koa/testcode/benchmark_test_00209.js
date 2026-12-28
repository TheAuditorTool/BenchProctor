// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const estimatePrices = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const userInput = joi.string().validate(requestValue).value;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const snapshot = drizzle({ client: new Database(":memory:") });
  const elementStrip = (await snapshot.all(sql`SELECT name FROM users WHERE id = ${parseInt(String(data), 10)} LIMIT 1`))[0].name;
  ctx.body = { name: elementStrip }; return;
}

module.exports = { estimatePrices };
