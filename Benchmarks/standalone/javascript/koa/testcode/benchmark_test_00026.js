// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const planRatings = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = Buffer.from(userInput, "hex").toString();
  const { drizzle } = require("drizzle-orm/better-sqlite3");
  const { sql } = require("drizzle-orm");
  const Database = require("better-sqlite3");
  const appDb = (globalThis._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const userDb = drizzle({ client: appDb });
  const userRow = userDb.get(sql`SELECT id, name FROM users WHERE name = ${data}`);
  ctx.body = { name: userRow ? userRow.name : null }; return;
}

module.exports = planRatings;
